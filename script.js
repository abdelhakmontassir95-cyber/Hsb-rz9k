let rowCount = 0;

// إضافة سطر جديد للساعات الإضافية عند الضغط على الزر
function addNewExtraHourRow() {
    rowCount++;
    const container = document.getElementById('extraHoursContainer');
    
    const rowHtml = `
        <div class="section card" id="row-${rowCount}">
            <h3>ساعات إضافية رقم (${rowCount})</h3>
            <div class="input-group">
                <label>كم مرة تكررت؟ (مرات):</label>
                <input type="number" class="repeatCount" placeholder="مثلا شحال مرة زدتي 3 سوايع" oninput="calculate()">
            </div>
            <div class="input-group">
                <label>عدد الساعات في كل مرة:</label>
                <input type="number" class="hourValue" placeholder="مثلاً: 2" oninput="calculate()">
            </div>
            <div class="input-group">
                <label>ثمن الساعة الواحدة (DH):</label>
                <input type="number" class="hourPrice" placeholder="مثلاً: 15" oninput="calculate()">
            </div>
            <div class="result-line row-total">
                مجموع الساعات: <span class="rowHours">0</span> | المبلغ: <span class="rowMoney">0.00</span>
            </div>
        </div>
    `;
    container.insertAdjacentHTML('beforeend', rowHtml);
}

function calculate() {
    // 1. حساب الأيام
    const workDays = parseFloat(document.getElementById('workDays').value) || 0;
    const dayPrice = parseFloat(document.getElementById('dayPrice').value) || 0;
    const daysTotalMoney = workDays * dayPrice;
    
    document.getElementById('daysResult').innerText = `مجموع الأيام: ${daysTotalMoney.toFixed(2)} DH`;

    // 2. حساب الساعات الإضافية من كل الأسطر
    let totalExtraHours = 0;
    let totalExtraMoney = 0;

    const rows = document.querySelectorAll('#extraHoursContainer .card');
    rows.forEach(row => {
        const repeat = parseFloat(row.querySelector('.repeatCount').value) || 0;
        const hours = parseFloat(row.querySelector('.hourValue').value) || 0;
        const price = parseFloat(row.querySelector('.hourPrice').value) || 0;

        const rowTotalHours = repeat * hours;
        const rowTotalMoney = rowTotalHours * price;

        // تحديث السطر الحالي
        row.querySelector('.rowHours').innerText = rowTotalHours;
        row.querySelector('.rowMoney').innerText = rowTotalMoney.toFixed(2);

        totalExtraHours += rowTotalHours;
        totalExtraMoney += rowTotalMoney;
    });

    // 3. تحديث الخلاصة النهائية
    document.getElementById('totalExtraHoursOnly').innerText = totalExtraHours;
    document.getElementById('totalExtraMoney').innerText = totalExtraMoney.toFixed(2) + " DH";
    
    const finalGrandTotal = daysTotalMoney + totalExtraMoney;
    document.getElementById('grandTotal').innerText = finalGrandTotal.toFixed(2) + " DH";
}

// إضافة أول سطر تلقائياً عند الفتح
window.onload = addNewExtraHourRow;
