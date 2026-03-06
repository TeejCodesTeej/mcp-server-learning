---
name: health-assistant
description: Calculate and analyze Body Mass Index (BMI) using the Health Assistant MCP server
---

# Health Assistant

Provides LLM access to health metric calculations through an MCP server, specifically for calculating Body Mass Index based on weight and height measurements.

## When to Use This Skill

- Calculate BMI for individuals when given weight (kg) and height (m)
- Analyze BMI results to determine health categories (underweight, normal, overweight, obese)
- Provide health insights based on body composition metrics
- Compare multiple BMI calculations for different people or scenarios

## Instructions

1. **Invoke the calculate_bmi tool** with the following inputs:
   - `weightKg`: Weight in kilograms (number)
   - `heightM`: Height in meters (number)

2. **Interpret the result**: The tool returns BMI value rounded to 2 decimal places

3. **Use BMI categories** to provide context:
   - BMI < 18.5: Underweight
   - BMI 18.5-24.9: Normal weight
   - BMI 25-29.9: Overweight
   - BMI ≥ 30: Obese

4. **Provide health context**: Always explain what the BMI means for the person's health status

## Examples

**Example 1: Normal BMI**
- Input: Weight 70 kg, Height 1.75 m
- Calculation: 70 / (1.75 × 1.75) = 22.86
- Result: Normal weight range, healthy BMI
- Response: "Your BMI is 22.86, which falls in the normal healthy range."

**Example 2: Overweight BMI**
- Input: Weight 85 kg, Height 1.70 m
- Calculation: 85 / (1.70 × 1.70) = 29.41
- Result: Overweight category
- Response: "Your BMI is 29.41, which is in the overweight range. Consider lifestyle adjustments."

**Example 3: Multiple comparisons**
- Compare BMI across a group and identify health trends
- Track BMI changes over time with consistent measurement units

## Prerequisites

- MCP server running with the Health Assistant configured
- Measurements in metric units (kilograms and meters)
- Valid numeric inputs for accurate calculations

## Error Handling

- If height is 0 or negative: Invalid input, request recalculation
- If weight is negative: Invalid measurement, ask for verification
- If values seem unrealistic: Confirm measurements with user before calculation
