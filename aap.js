
function calculateBMI() {
    const userWeight = Number(document.getElementById('weight').value);
    const userHeight = Number(document.getElementById('height').value);

    if (userWeight <= 0 || userHeight <= 0) {
        alert("Please enter valid weight and height values.");
        return;
    }

    const heightInMeters = userHeight / 100;
    const bmi = userWeight / (heightInMeters * heightInMeters);

    const resultElement = document.getElementById('result');
    const message = document.getElementById('message');

    resultElement.textContent = `Your BMI is ${bmi.toFixed(2)}`;

    if (bmi < 18.5) {
        message.textContent = "Underweight";
    } 
    else if (bmi >= 18.5 && bmi < 24.9) {
        message.textContent = "Normal weight";
    } 
    else if (bmi >= 25 && bmi < 29.9) {
        message.textContent = "Overweight";
    } 
        else if (bmi >= 30 && bmi < 34.9) {
        message.textContent = "Obesity (Class 1)";
    } 
    else if (bmi >= 35 && bmi < 39.9) {
        message.textContent = "Obesity (Class 2)";
    }
    else {
        message.textContent = "Extreme Obesity (Class 3)";
    }

}

document.getElementById('btn').addEventListener('click', function(event) {
    event.preventDefault();
    calculateBMI();
});
