let finalFee = 0;

function calculateDiscount(){

let total =
parseFloat(
document.getElementById("totalFees").value
);

let discount =
parseFloat(
document.getElementById("discount").value
);

if(!total || !discount){
alert("Enter Fees & Discount");
return;
}

finalFee =
total -
(total*discount/100);

document.getElementById("discountBox").style.display="block";

document.getElementById("originalFee").innerText =
total.toLocaleString();

document.getElementById("discountValue").innerText =
discount;

document.getElementById("finalFee").innerText =
finalFee.toLocaleString();

document.getElementById("oneTimeAmount").innerText =
finalFee.toLocaleString();
}

function showPayment(){

document.getElementById("paymentSection").style.display="block";
}

function showOneTime(){

document.getElementById("oneTimeBox").style.display="block";
document.getElementById("emiBox").style.display="none";

/* 10% Flexibility */

let flexibilityAmount = finalFee * 0.10;

let payableAmount = finalFee - flexibilityAmount;

document.getElementById("oneTimeBox").innerHTML = `

<h3>One Time Payment</h3>

<p><strong>Final Fees :</strong> ₹${finalFee.toLocaleString()}</p>

<p><strong>One Time Payment Flexibility (10%) :</strong>
₹${flexibilityAmount.toFixed(0)}</p>

<h2 style="color:green;margin-top:15px;">
Payable Amount : ₹${payableAmount.toFixed(0)}
</h2>

`;
}

function showEMI(){

document.getElementById("emiBox").style.display="block";
document.getElementById("oneTimeBox").style.display="none";
}

function calculateEMI(){

let regFee =
parseFloat(
document.getElementById("regFee").value
) || 0;

let months =
parseInt(
document.getElementById("months").value
);

let remaining =
finalFee - regFee;

let emi =
remaining / months;

document.getElementById("emiResult").innerHTML =

`
<p>Final Fees: ₹${finalFee.toLocaleString()}</p>
<p>Registration Fees: ₹${regFee.toLocaleString()}</p>
<p>Remaining Fees: ₹${remaining.toLocaleString()}</p>
<p>Monthly EMI (${months} Months): ₹${emi.toFixed(0)}</p>
`;
}