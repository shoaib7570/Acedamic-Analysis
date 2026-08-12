import sys
import json
import math

def calculate_mean(numbers):
    if not numbers:
        return 0.0
    return sum(numbers) / len(numbers)

def calculate_std(numbers, mean):
    if len(numbers) <= 1:
        return 0.0
    variance = sum((x - mean) ** 2 for x in numbers) / (len(numbers) - 1)
    return math.sqrt(variance)

def calculate_correlation(x_vals, y_vals):
    n = len(x_vals)
    if n <= 1:
        return 0.0
    mean_x = calculate_mean(x_vals)
    mean_y = calculate_mean(y_vals)
    
    num = sum((x_vals[i] - mean_x) * (y_vals[i] - mean_y) for i in range(n))
    den_x = sum((x_vals[i] - mean_x) ** 2 for i in range(n))
    den_y = sum((y_vals[i] - mean_y) ** 2 for i in range(n))
    
    if den_x == 0 or den_y == 0:
        return 0.0
    return round(num / math.sqrt(den_x * den_y), 3)

def linear_regression(x_vals, y_vals):
    n = len(x_vals)
    if n <= 1:
        return {"slope": 0, "intercept": 0, "r_squared": 0}
    mean_x = calculate_mean(x_vals)
    mean_y = calculate_mean(y_vals)
    
    num = sum((x_vals[i] - mean_x) * (y_vals[i] - mean_y) for i in range(n))
    den = sum((x_vals[i] - mean_x) ** 2 for i in range(n))
    
    slope = num / den if den != 0 else 0
    intercept = mean_y - (slope * mean_x)
    
    r_val = calculate_correlation(x_vals, y_vals)
    r_squared = round(r_val ** 2, 3)
    
    return {
        "slope": round(slope, 3),
        "intercept": round(intercept, 3),
        "r_squared": r_squared
    }

def analyze_students(students, target_scholarship_count=3):
    if not students:
        return {"error": "No student records provided"}
    
    gpas = [s.get("gpa", 0.0) for s in students]
    study_hours = [s.get("weeklyStudyHours", 0) for s in students]
    attendance = [s.get("attendancePct", 0) for s in students]
    extra_scores = [s.get("extracurricularScore", 0) for s in students] # 0-100
    research_scores = [s.get("researchScore", 0) for s in students] # 0-100
    
    avg_gpa = round(calculate_mean(gpas), 2)
    std_gpa = round(calculate_std(gpas, avg_gpa), 2)
    avg_study = round(calculate_mean(study_hours), 1)
    avg_attendance = round(calculate_mean(attendance), 1)
    
    # Correlation matrix
    corr_study_gpa = calculate_correlation(study_hours, gpas)
    corr_attendance_gpa = calculate_correlation(attendance, gpas)
    
    # Linear Regression: Study Hours -> GPA
    reg_model = linear_regression(study_hours, gpas)
    
    # Process individual analytics and scholarship evaluation
    evaluated_students = []
    
    for s in students:
        gpa = s.get("gpa", 0.0)
        sh = s.get("weeklyStudyHours", 0)
        att = s.get("attendancePct", 0)
        extra = s.get("extracurricularScore", 0) # scale 0-100
        research = s.get("researchScore", 0) # scale 0-100
        community = s.get("communityHours", 0) # scale 0-100 hours
        
        # Predicted GPA based on regression
        predicted_gpa = round(min(4.0, max(0.0, reg_model["intercept"] + reg_model["slope"] * sh)), 2)
        
        # Risk Mining algorithm
        risk_score = 0
        risk_level = "Low"
        if gpa < 2.5:
            risk_score += 40
        elif gpa < 3.0:
            risk_score += 20
            
        if att < 75:
            risk_score += 35
        elif att < 85:
            risk_score += 15
            
        if sh < 10:
            risk_score += 25
            
        if risk_score >= 50:
            risk_level = "High Risk"
        elif risk_score >= 25:
            risk_level = "Moderate Risk"
        else:
            risk_level = "Low Risk / On Track"
            
        # Scholarship Score Calculation (Weighted Formula)
        # Academic (45%), Extracurricular (25%), Research/Projects (15%), Community (15%)
        normalized_gpa = (gpa / 4.0) * 100
        normalized_community = min(100, (community / 50.0) * 100)
        
        scholarship_composite_score = round(
            (normalized_gpa * 0.45) +
            (extra * 0.25) +
            (research * 0.15) +
            (normalized_community * 0.15),
            1
        )
        
        award_tier = "Not Eligible"
        funding_percentage = 0
        
        if scholarship_composite_score >= 88 and gpa >= 3.6:
            award_tier = "Presidential Honor Gold Grant"
            funding_percentage = 100
        elif scholarship_composite_score >= 78 and gpa >= 3.3:
            award_tier = "Dean's Academic Excellence Award"
            funding_percentage = 60
        elif scholarship_composite_score >= 68 and gpa >= 3.0:
            award_tier = "STEM & Leadership Fellowship"
            funding_percentage = 35
        elif scholarship_composite_score >= 58:
            award_tier = "Merit Growth Support Tier"
            funding_percentage = 15
            
        evaluated_students.append({
            "id": s.get("id"),
            "name": s.get("name"),
            "major": s.get("major"),
            "year": s.get("year"),
            "gpa": gpa,
            "weeklyStudyHours": sh,
            "attendancePct": att,
            "extracurricularScore": extra,
            "researchScore": research,
            "communityHours": community,
            "predictedGPA": predicted_gpa,
            "riskLevel": risk_level,
            "riskScore": risk_score,
            "scholarshipScore": scholarship_composite_score,
            "scholarshipAward": award_tier,
            "fundingPercentage": funding_percentage,
            "recommendation": get_improvement_tip(gpa, att, sh, extra)
        })
        
    # Sort students by scholarship composite score descending
    evaluated_students.sort(key=lambda x: x["scholarshipScore"], reverse=True)
    
    # Identify top scholarship candidates
    scholarship_recipients = evaluated_students[:target_scholarship_count]
    
    return {
        "summary": {
            "totalStudents": len(students),
            "averageGPA": avg_gpa,
            "stdDevGPA": std_gpa,
            "averageStudyHours": avg_study,
            "averageAttendance": avg_attendance,
            "correlationStudyHoursGPA": corr_study_gpa,
            "correlationAttendanceGPA": corr_attendance_gpa,
            "regressionStudyToGPA": reg_model
        },
        "students": evaluated_students,
        "scholarshipRecipients": scholarship_recipients
    }

def get_improvement_tip(gpa, att, sh, extra):
    tips = []
    if gpa < 3.2:
        tips.append("Boost GPA to 3.5+ with targeted tutoring in low-scoring subjects.")
    if sh < 15:
        tips.append("Increase weekly study hours by 4-6 hours using Pomodoro prep cycles.")
    if att < 85:
        tips.append("Improve lecture attendance above 90% for active participation credits.")
    if extra < 60:
        tips.append("Join 1-2 campus student chapters or hackathons to elevate extracurricular score.")
    if not tips:
        tips.append("Maintain high performance! Focus on research publication or mentoring junior peers.")
    return " ".join(tips)

if __name__ == "__main__":
    try:
        raw_input = sys.stdin.read()
        if raw_input.strip():
            payload = json.loads(raw_input)
            students = payload.get("students", [])
            target_count = payload.get("targetScholarships", 3)
            results = analyze_students(students, target_count)
            print(json.dumps(results, indent=2))
        else:
            print(json.dumps({"error": "Empty input"}))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
