import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as d3 from 'd3';
import {
  Activity,
  GitCommit,
  GitBranch,
  Github,
  Calendar,
  Layers,
  Sparkles,
  RefreshCw,
  Clock,
  TrendingUp,
  ShieldCheck,
  Award,
  ExternalLink,
} from 'lucide-react';

// Seeded pseudo-random generator for consistent project metrics
function generateCommitData(projectId, days = 112) {
  const seed = (projectId || 'default').split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const data = [];
  const today = new Date();

  // Activities bank
  const activities = [
    'Refactored data processing pipeline',
    'Added unit test suite for state engine',
    'Updated API endpoints & schema validation',
    'Optimized database queries & indexing',
    'Implemented responsive dashboard layout',
    'Fixed edge case in grade calculation',
    'Added D3 visualization charts',
    'Updated project documentation & README',
    'Merged pull request for authentication module',
    'Resolved async race condition in scheduler',
  ];

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);

    // Day of week factor (weekends lower commit probability)
    const dayOfWeek = d.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    const pseudoRandom = Math.sin(seed * 999 + i * 13) * 10000;
    const normVal = Math.abs(pseudoRandom - Math.floor(pseudoRandom));

    let count = 0;
    if (!isWeekend) {
      if (normVal > 0.35) {
        count = Math.floor(normVal * 9) + 1;
      }
    } else if (normVal > 0.7) {
      count = Math.floor(normVal * 4) + 1;
    }

    const additions = count * Math.floor(normVal * 45 + 12);
    const deletions = count * Math.floor(normVal * 18 + 4);
    const activityIndex = Math.floor(normVal * activities.length);

    data.push({
      date: d,
      dateStr: d.toISOString().split('T')[0],
      count,
      additions,
      deletions,
      activity: count > 0 ? activities[activityIndex] : 'No commits recorded',
      dayOfWeek,
    });
  }

  return data;
}

export const ProjectHealthD3 = ({ student, selectedProject, onSelectProject }) => {
  const projects = student?.projects || [];
  const currentProject = selectedProject || projects[0] || {
    id: 'demo-1',
    title: 'Scholarship Decision Engine',
    courseCode: 'CS 401',
    githubUrl: 'https://github.com/elena-rostova/scholarship-pipeline-js',
    status: 'In Progress',
    progressPct: 85,
  };

  const [timeframe, setTimeframe] = useState('112'); // 112 days = 16 weeks
  const [dataSeed, setDataSeed] = useState(0);

  // Generate historical commit data
  const rawCommitData = useMemo(() => {
    return generateCommitData(currentProject.id + dataSeed, parseInt(timeframe, 10));
  }, [currentProject.id, timeframe, dataSeed]);

  // Aggregate stats
  const totalCommits = useMemo(() => rawCommitData.reduce((acc, d) => acc + d.count, 0), [rawCommitData]);
  const activeDaysCount = useMemo(() => rawCommitData.filter((d) => d.count > 0).length, [rawCommitData]);
  const activeDaysPct = Math.round((activeDaysCount / rawCommitData.length) * 100);
  const totalAdditions = useMemo(() => rawCommitData.reduce((acc, d) => acc + d.additions, 0), [rawCommitData]);
  const totalDeletions = useMemo(() => rawCommitData.reduce((acc, d) => acc + d.deletions, 0), [rawCommitData]);

  // Streak calculation
  const longestStreak = useMemo(() => {
    let maxS = 0;
    let currentS = 0;
    for (const d of rawCommitData) {
      if (d.count > 0) {
        currentS++;
        if (currentS > maxS) maxS = currentS;
      } else {
        currentS = 0;
      }
    }
    return maxS;
  }, [rawCommitData]);

  // Refs for D3 Containers
  const heatmapRef = useRef(null);
  const timelineRef = useRef(null);
  const donutRef = useRef(null);

  // Health Metrics Breakdown
  const healthMetrics = useMemo(() => {
    const freqScore = Math.min(100, Math.round((totalCommits / (rawCommitData.length * 0.4)) * 100));
    const coverageScore = Math.min(100, 82 + (currentProject.progressPct || 50) * 0.15);
    const qualityScore = Math.min(100, 88 + (totalAdditions > 1000 ? 5 : 2));
    const resolutionScore = Math.min(100, 90);
    const deadlineScore = currentProject.status === 'Completed' ? 100 : Math.min(100, (currentProject.progressPct || 60) + 20);

    const overall = Math.round(
      freqScore * 0.25 + coverageScore * 0.2 + qualityScore * 0.25 + resolutionScore * 0.15 + deadlineScore * 0.15
    );

    return {
      overall,
      components: [
        { name: 'Commit Frequency', score: Math.round(freqScore), color: '#10b981' },
        { name: 'Code Quality', score: Math.round(qualityScore), color: '#06b6d4' },
        { name: 'Test Coverage', score: Math.round(coverageScore), color: '#6366f1' },
        { name: 'Issue Resolution', score: Math.round(resolutionScore), color: '#f59e0b' },
        { name: 'Deadline Buffer', score: Math.round(deadlineScore), color: '#8b5cf6' },
      ],
    };
  }, [totalCommits, rawCommitData.length, currentProject, totalAdditions]);

  // -------------------------------------------------------------
  // 1. D3 CONTRIBUTION HEATMAP RENDER
  // -------------------------------------------------------------
  useEffect(() => {
    if (!heatmapRef.current) return;

    // Clear previous SVG
    d3.select(heatmapRef.current).selectAll('*').remove();

    const cellSize = 13;
    const cellGap = 3;
    const weekCount = Math.ceil(rawCommitData.length / 7);
    const margin = { top: 25, right: 20, bottom: 25, left: 35 };
    const width = weekCount * (cellSize + cellGap) + margin.left + margin.right;
    const height = 7 * (cellSize + cellGap) + margin.top + margin.bottom;

    const svg = d3
      .select(heatmapRef.current)
      .append('svg')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('width', '100%')
      .attr('height', '100%')
      .style('font-family', 'sans-serif');

    // Color Scale: Green threshold scale
    const colorScale = d3
      .scaleThreshold()
      .domain([1, 3, 5, 8])
      .range(['#f1f5f9', '#a7f3d0', '#34d399', '#10b981', '#047857']);

    // Tooltip DIV setup
    const tooltip = d3
      .select(heatmapRef.current)
      .append('div')
      .style('position', 'absolute')
      .style('visibility', 'hidden')
      .style('background-color', '#0f172a')
      .style('color', '#ffffff')
      .style('padding', '6px 10px')
      .style('border-radius', '6px')
      .style('font-size', '11px')
      .style('pointer-events', 'none')
      .style('box-shadow', '0 4px 12px rgba(0, 0, 0, 0.15)')
      .style('z-index', '50');

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    // Day Labels (Mon, Wed, Fri)
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    [1, 3, 5].forEach((dIndex) => {
      g.append('text')
        .attr('x', -8)
        .attr('y', dIndex * (cellSize + cellGap) + cellSize / 2 + 3)
        .attr('text-anchor', 'end')
        .attr('fill', '#94a3b8')
        .attr('font-size', '9px')
        .text(dayNames[dIndex]);
    });

    // Month Labels
    const monthFormatter = d3.timeFormat('%b');
    let lastMonth = -1;

    rawCommitData.forEach((d, i) => {
      const weekIndex = Math.floor(i / 7);
      const dayIndex = d.date.getDay();

      if (dayIndex === 0) {
        const month = d.date.getMonth();
        if (month !== lastMonth) {
          lastMonth = month;
          g.append('text')
            .attr('x', weekIndex * (cellSize + cellGap))
            .attr('y', -8)
            .attr('fill', '#64748b')
            .attr('font-size', '10px')
            .attr('font-weight', '600')
            .text(monthFormatter(d.date));
        }
      }

      // Draw Day Square
      g.append('rect')
        .attr('x', weekIndex * (cellSize + cellGap))
        .attr('y', dayIndex * (cellSize + cellGap))
        .attr('width', cellSize)
        .attr('height', cellSize)
        .attr('rx', 2.5)
        .attr('fill', colorScale(d.count))
        .attr('stroke', '#e2e8f0')
        .attr('stroke-width', 0.5)
        .style('cursor', 'pointer')
        .style('transition', 'transform 0.1s ease, filter 0.1s ease')
        .on('mouseover', function (event) {
          d3.select(this).attr('stroke', '#047857').attr('stroke-width', 1.5);
          tooltip.style('visibility', 'visible').html(`
              <div style="font-weight: 700; color: #38bdf8;">${d3.timeFormat('%a, %b %d, %Y')(d.date)}</div>
              <div style="margin-top: 2px;">⚡ <b>${d.count} commits</b> (${d.additions}++ / ${d.deletions}--)</div>
              <div style="font-size: 10px; color: #94a3b8; margin-top: 2px; font-style: italic;">"${d.activity}"</div>
            `);
        })
        .on('mousemove', function (event) {
          const [mouseX, mouseY] = d3.pointer(event, heatmapRef.current);
          tooltip.style('top', `${mouseY - 50}px`).style('left', `${mouseX + 12}px`);
        })
        .on('mouseout', function () {
          d3.select(this).attr('stroke', '#e2e8f0').attr('stroke-width', 0.5);
          tooltip.style('visibility', 'hidden');
        });
    });

    // Heatmap Legend
    const legendG = svg
      .append('g')
      .attr('transform', `translate(${width - margin.right - 120}, ${height - 12})`);

    legendG
      .append('text')
      .attr('x', -8)
      .attr('y', 9)
      .attr('text-anchor', 'end')
      .attr('font-size', '9px')
      .attr('fill', '#94a3b8')
      .text('Less');

    [0, 2, 4, 6, 9].forEach((val, i) => {
      legendG
        .append('rect')
        .attr('x', i * 14)
        .attr('y', 0)
        .attr('width', 10)
        .attr('height', 10)
        .attr('rx', 2)
        .attr('fill', colorScale(val));
    });

    legendG
      .append('text')
      .attr('x', 5 * 14 + 4)
      .attr('y', 9)
      .attr('font-size', '9px')
      .attr('fill', '#94a3b8')
      .text('More');
  }, [rawCommitData]);

  // -------------------------------------------------------------
  // 2. D3 COMMIT VELOCITY & SPRINT TIMELINE CHART
  // -------------------------------------------------------------
  useEffect(() => {
    if (!timelineRef.current) return;

    d3.select(timelineRef.current).selectAll('*').remove();

    // Group data into 7-day weekly buckets
    const weeklyData = [];
    for (let i = 0; i < rawCommitData.length; i += 7) {
      const slice = rawCommitData.slice(i, i + 7);
      const weekLabel = d3.timeFormat('W%V (%b %d)')(slice[0].date);
      const totalC = slice.reduce((acc, d) => acc + d.count, 0);
      const totalAdd = slice.reduce((acc, d) => acc + d.additions, 0);
      const totalDel = slice.reduce((acc, d) => acc + d.deletions, 0);

      weeklyData.push({
        weekLabel,
        startDate: slice[0].date,
        commits: totalC,
        additions: totalAdd,
        deletions: totalDel,
      });
    }

    const margin = { top: 20, right: 25, bottom: 35, left: 40 };
    const width = 600;
    const height = 190;

    const svg = d3
      .select(timelineRef.current)
      .append('svg')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('width', '100%')
      .attr('height', '100%');

    // Scales
    const xScale = d3
      .scaleTime()
      .domain(d3.extent(weeklyData, (d) => d.startDate))
      .range([margin.left, width - margin.right]);

    const maxCommits = d3.max(weeklyData, (d) => d.commits) || 10;
    const yScale = d3
      .scaleLinear()
      .domain([0, Math.ceil(maxCommits * 1.15)])
      .nice()
      .range([height - margin.bottom, margin.top]);

    // Gridlines
    const yGrid = d3.axisLeft(yScale).ticks(4).tickSize(-width + margin.left + margin.right).tickFormat('');
    svg
      .append('g')
      .attr('transform', `translate(${margin.left},0)`)
      .attr('color', '#f1f5f9')
      .call(yGrid)
      .select('.domain')
      .remove();

    // Area Generator
    const area = d3
      .area()
      .x((d) => xScale(d.startDate))
      .y0(height - margin.bottom)
      .y1((d) => yScale(d.commits))
      .curve(d3.curveMonotoneX);

    // Line Generator
    const line = d3
      .line()
      .x((d) => xScale(d.startDate))
      .y((d) => yScale(d.commits))
      .curve(d3.curveMonotoneX);

    // Gradient fill
    const gradientId = `commit-grad-${currentProject.id}`;
    const defs = svg.append('defs');
    const gradient = defs.append('linearGradient').attr('id', gradientId).attr('x1', '0').attr('y1', '0').attr('x2', '0').attr('y2', '1');
    gradient.append('stop').attr('offset', '0%').attr('stop-color', '#10b981').attr('stop-opacity', 0.4);
    gradient.append('stop').attr('offset', '100%').attr('stop-color', '#10b981').attr('stop-opacity', 0.0);

    // Render Area
    svg.append('path').datum(weeklyData).attr('fill', `url(#${gradientId})`).attr('d', area);

    // Render Line
    svg
      .append('path')
      .datum(weeklyData)
      .attr('fill', 'none')
      .attr('stroke', '#059669')
      .attr('stroke-width', 2.5)
      .attr('d', line);

    // Render Data Dots
    svg
      .selectAll('.data-dot')
      .data(weeklyData)
      .enter()
      .append('circle')
      .attr('cx', (d) => xScale(d.startDate))
      .attr('cy', (d) => yScale(d.commits))
      .attr('r', 4)
      .attr('fill', '#ffffff')
      .attr('stroke', '#047857')
      .attr('stroke-width', 2);

    // Axes
    const xAxis = d3
      .axisBottom(xScale)
      .ticks(6)
      .tickFormat(d3.timeFormat('%b %d'));

    const yAxis = d3.axisLeft(yScale).ticks(4);

    svg
      .append('g')
      .attr('transform', `translate(0,${height - margin.bottom})`)
      .call(xAxis)
      .attr('color', '#94a3b8')
      .selectAll('text')
      .attr('font-size', '10px');

    svg
      .append('g')
      .attr('transform', `translate(${margin.left},0)`)
      .call(yAxis)
      .attr('color', '#94a3b8')
      .selectAll('text')
      .attr('font-size', '10px');
  }, [rawCommitData, currentProject.id]);

  // -------------------------------------------------------------
  // 3. D3 RADIAL DONUT CHART (PROJECT HEALTH METRICS)
  // -------------------------------------------------------------
  useEffect(() => {
    if (!donutRef.current) return;

    d3.select(donutRef.current).selectAll('*').remove();

    const width = 160;
    const height = 160;
    const radius = Math.min(width, height) / 2 - 10;

    const svg = d3
      .select(donutRef.current)
      .append('svg')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('width', '100%')
      .attr('height', '100%');

    const g = svg.append('g').attr('transform', `translate(${width / 2},${height / 2})`);

    const pie = d3
      .pie()
      .value((d) => d.score)
      .sort(null);

    const arc = d3
      .arc()
      .innerRadius(radius - 18)
      .outerRadius(radius)
      .cornerRadius(4)
      .padAngle(0.04);

    const arcs = g.selectAll('.arc').data(pie(healthMetrics.components)).enter().append('g').attr('class', 'arc');

    arcs
      .append('path')
      .attr('d', arc)
      .attr('fill', (d) => d.data.color)
      .style('transition', 'opacity 0.2s ease')
      .on('mouseover', function () {
        d3.select(this).style('opacity', 0.8);
      })
      .on('mouseout', function () {
        d3.select(this).style('opacity', 1);
      });

    // Center Text: Overall Score
    g.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '-0.1em')
      .attr('font-size', '22px')
      .attr('font-weight', '800')
      .attr('fill', '#0f172a')
      .text(`${healthMetrics.overall}%`);

    g.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '1.4em')
      .attr('font-size', '9px')
      .attr('font-weight', '700')
      .attr('fill', '#64748b')
      .text('HEALTH INDEX');
  }, [healthMetrics]);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden space-y-6 p-5">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700">
              <Activity className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span>D3 Project Health & Contribution Analytics</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold tracking-wide uppercase">
                  Live D3.js
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Visualizing commit patterns, sprint velocity, and code quality indices for project capstones.
              </p>
            </div>
          </div>
        </div>

        {/* Project Selector & Timeframe Filter */}
        <div className="flex flex-wrap items-center gap-2.5">
          {projects.length > 0 && (
            <select
              value={currentProject.id}
              onChange={(e) => {
                const found = projects.find((p) => p.id === e.target.value);
                if (found && onSelectProject) onSelectProject(found);
              }}
              className="text-xs px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-medium text-slate-800 shadow-2xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} ({p.courseCode || 'CS'})
                </option>
              ))}
            </select>
          )}

          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg text-xs font-semibold">
            <button
              onClick={() => setTimeframe('56')}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                timeframe === '56' ? 'bg-white text-emerald-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              8 Wks
            </button>
            <button
              onClick={() => setTimeframe('112')}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                timeframe === '112' ? 'bg-white text-emerald-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              16 Wks
            </button>
          </div>

          <button
            onClick={() => setDataSeed((prev) => prev + 1)}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer"
            title="Refresh analytics dataset"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Top Health Metric Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider">Total Commits</span>
            <GitCommit className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl font-bold text-slate-900">{totalCommits}</div>
          <p className="text-[10px] text-slate-500 mt-1">Across last {timeframe} days</p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider">Active Days</span>
            <Calendar className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl font-bold text-slate-900">
            {activeDaysPct}% <span className="text-xs font-normal text-slate-500">({activeDaysCount} days)</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">Consistency rating</p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider">Longest Streak</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl font-bold text-slate-900">{longestStreak} days</div>
          <p className="text-[10px] text-slate-500 mt-1">Uninterrupted activity</p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider">Net Code Changes</span>
            <GitBranch className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5 mt-1">
            <span className="text-emerald-600">+{totalAdditions}</span>
            <span className="text-rose-500">-{totalDeletions}</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">Lines of code modified</p>
        </div>
      </div>

      {/* Main D3 Heatmap Section */}
      <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Github className="w-4 h-4 text-slate-800" />
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              D3 Contribution Heatmap ({currentProject.title})
            </h4>
          </div>
          {currentProject.githubUrl && (
            <a
              href={currentProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-mono text-emerald-700 hover:underline flex items-center gap-1"
            >
              <span>{currentProject.githubUrl.replace('https://github.com/', '')}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>

        {/* Heatmap D3 Container */}
        <div className="relative overflow-x-auto" ref={heatmapRef} />
      </div>

      {/* Two-Column Grid: D3 Velocity Line Chart + Radial Health Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sprint Commit Velocity (Line / Area) */}
        <div className="lg:col-span-2 p-4 rounded-xl border border-slate-200 bg-white shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Weekly Commit Velocity & Sprint Pace
              </h4>
            </div>
            <span className="text-[11px] text-slate-500">D3 Area Generator</span>
          </div>
          <div className="w-full" ref={timelineRef} />
        </div>

        {/* Donut Chart: Project Health Breakdown */}
        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Project Health Score</h4>
            </div>

            <div className="flex items-center justify-center py-2" ref={donutRef} />
          </div>

          {/* Dimension Breakdown List */}
          <div className="space-y-1.5 mt-2 pt-3 border-t border-slate-100">
            {healthMetrics.components.map((comp) => (
              <div key={comp.name} className="flex items-center justify-between text-[11px]">
                <div className="flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: comp.color }} />
                  <span className="text-slate-600 font-medium">{comp.name}</span>
                </div>
                <span className="font-bold text-slate-800">{comp.score}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
