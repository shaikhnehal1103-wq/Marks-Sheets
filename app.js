
var name;
var urdu, math, english, chemistry, physics;
var obtained, total, percentage, grade;


name = "Nehal";
urdu = 90;
math = 85;
english = 80;
chemistry = 75;
physics = 88;

total = 500;
obtained = urdu + math + english + chemistry + physics;
percentage = (obtained / total) * 100;


if (percentage >= 80) {
    grade = "A+ Grade";
} else if (percentage >= 70) {
    grade = "A Grade";
} else if (percentage >= 60) {
    grade = "B Grade";
} else if (percentage >= 50) {
    grade = "C Grade";
} else {
    grade = "Fail";
}


document.write("<h2>Name: " + name + "</h2>");

document.write("<table>");
document.write("<tr><th rowspan='2'>S.No.</th><th rowspan='2'>Subjects</th><th colspan='2'>Marks</th></tr>");
document.write("<tr><th>Obtained Marks</th><th>Total Marks</th></tr>");

document.write("<tr><td>1</td><td>Urdu</td><td>" + urdu + "</td><td>100</td></tr>");
document.write("<tr><td>2</td><td>Math</td><td>" + math + "</td><td>100</td></tr>");
document.write("<tr><td>3</td><td>English</td><td>" + english + "</td><td>100</td></tr>");
document.write("<tr><td>4</td><td>Chemistry</td><td>" + chemistry + "</td><td>100</td></tr>");
document.write("<tr><td>5</td><td>Physics</td><td>" + physics + "</td><td>100</td></tr>");

document.write("</table>");

document.write("<h3>Grand Total: " + obtained + " / " + total + "</h3>");
document.write("<h3>Grade: " + grade + "</h3>");