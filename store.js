// =====================================
// 1. قراءة المنتجات
// =====================================

const storeCards = document.getElementById("storeCards");

function getProducts() {

    try {
        return JSON.parse(localStorage.getItem("Products")) || [];
    } catch (error) {
        return [];
    }

}

// =====================================
// 2. حماية النصوص من HTML
// =====================================

function escapeHTML(value) {

    const element = document.createElement("div");

    element.textContent = value ?? "";

    return element.innerHTML;

}

// =====================================
// 3. رسم الكروت
// =====================================

function renderStore() {

    const products = getProducts();

    if (products.length === 0) {

        storeCards.innerHTML = `
            <p class="text-center text-muted">No products available</p>
        `;

        return;

    }

    let cards = "";

    products.forEach(function(product, index) {

        // السماح بالصور من الجهاز فقط
        const hasImage =
            typeof product.image === "string" &&
            product.image.startsWith("data:image/");

        const imageHTML = hasImage
            ? `<img src="${product.image}" class="card-img-top" alt="${escapeHTML(product.name)}">`
            : `<div class="no-image">No image</div>`;

        cards += `
            <section class="card" id="card${index + 1}">

                ${imageHTML}

                <div class="card-body">

                    <h4 class="card-title">${escapeHTML(product.name)}</h4>

                    <span class="badge bg-primary mb-2">
                        ${escapeHTML(product.category)}
                    </span>

                    <p class="card-text">${escapeHTML(product.description)}</p>

                    <p class="mb-1"><strong>Price:</strong> ${Number(product.price).toFixed(2)} EGP</p>

                    <p class="mb-3"><strong>Available:</strong> ${product.quantity}</p>

                    <button class="btn btn-success deliver-btn">توصيل</button>

                    <button class="btn btn-danger cancel-btn">إلغاء</button>

                </div>

            </section>
        `;

    });

    storeCards.innerHTML = cards;

}

// =====================================
// 4. التحديث التلقائي
// =====================================

// لما صفحة الإدارة تعدّل البيانات وصفحة الطلبات مفتوحة في تبويب تاني
window.addEventListener("storage", function(event) {

    if (event.key === "Products") {
        renderStore();
    }

});

// لما ترجع للتبويب أو الصفحة (احتياطي)
document.addEventListener("visibilitychange", function() {

    if (!document.hidden) {
        renderStore();
    }

});

// =====================================
// 5. تشغيل الصفحة
// =====================================

renderStore();