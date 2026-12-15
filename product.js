
const productName = document.getElementById("productName");
const productCategory = document.getElementById("productCategory");
const productPrice = document.getElementById("productPrice");
const productQuantity = document.getElementById("productQuantity");
const productDescription = document.getElementById("productDescription");
const productImage = document.getElementById("productImage");
const imageHint = document.getElementById("imageHint");
let currentImage = "";   // الصورة المحفوظة حاليًا (Base64)

// =====================================
// 2. الأزرار
// =====================================

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");

// =====================================
// 3. عناصر الصفحة
// =====================================

const productForm = document.getElementById("productForm");
const productsTable = document.getElementById("productsTable");
const formTitle = document.getElementById("formTitle");
const message = document.getElementById("message");

// =====================================
// 4. Local Storage
// =====================================

let Products = JSON.parse(localStorage.getItem("Products")) || [
    {
        id: 1,
        name: "Apple",
        category: "phone",
        price: 500,
        quantity: 4,
        description: "Apple phone"
    }
];

let updateIndex = null;

// =====================================
// 5. حفظ البيانات
// =====================================

function saveProducts() {

    localStorage.setItem("Products", JSON.stringify(Products));

}

// =====================================
// 6. حماية النصوص من HTML
// =====================================

function escapeHTML(value) {

    const element = document.createElement("div");

    element.textContent = value ?? "";

    return element.innerHTML;

}

// =====================================
// 7. الرسائل
// =====================================

function showMessage(text, type) {

    message.innerHTML = `
        <div class="alert alert-${type}">
            ${escapeHTML(text)}
        </div>
    `;

}

// =====================================
// 8. قراءة وعرض المنتجات
// =====================================

function displayProducts() {

    let rows = "";

    Products.map(function(product, index) {

        const total = product.price * product.quantity;

        rows += `
            <tr>

                <td>${index + 1}</td>

                <td>${escapeHTML(product.name)}</td>

                <td>
                    <span class="badge bg-primary">
                        ${escapeHTML(product.category)}
                    </span>
                </td>

                <td>${product.price.toFixed(2)}</td>

                <td>${total.toFixed(2)}</td>

                <td>${product.quantity}</td>

                <td>${escapeHTML(product.description)}</td>
                <td>
    ${
        product.image
        ? `<a href="${product.image}" target="_blank" rel="noopener noreferrer">
               <img src="${product.image}" alt="product" width="50" height="50" style="object-fit: contain;">
           </a>`
        : `<span class="text-muted">No image</span>`
    }
</td>

                <td>

                    <button
                        class="btn btn-warning btn-sm"
                        onclick="editProduct(${index})">
                        Edit
                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="deleteProduct(${index})">
                        Delete
                    </button>

                </td>

            </tr>
        `;

    });

    // لو مفيش منتجات

    if (Products.length === 0) {

        rows = `
            <tr>
                <td colspan="8" class="text-center text-muted py-5">
                    No products available
                </td>
            </tr>
        `;

    }

    // عرض البيانات في الجدول

    productsTable.innerHTML = rows;

    deleteAllBtn.disabled = Products.length === 0;

    // تحديث الإحصائيات

    updataStatistucs();

}

// =====================================
// 9. إضافة منتج جديد
// =====================================
function readImage(file) {

    return new Promise(function(resolve, reject) {

        const reader = new FileReader();

        reader.onload = function() {
            resolve(reader.result);
        };

        reader.onerror = function() {
            reject(new Error("Failed to read image"));
        };

        reader.readAsDataURL(file);

    });

}
function createProduct(product) {

    Products.push(product);

    showMessage("Product added successfully", "success");

}

// =====================================
// 10. تعديل منتج
// =====================================

function updateProduct(product) {

    Products[updateIndex] = {
        ...Products[updateIndex],
        ...product
    };

    showMessage("Product updated successfully", "success");

    updateIndex = null;

}

// =====================================
// 11. استقبال البيانات من الفورم
// =====================================
productForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const product = {

        name: productName.value.trim(),

        category: productCategory.value.trim(),

        price: Number(productPrice.value),

        quantity: Number(productQuantity.value),

        description: productDescription.value.trim(),

        image: currentImage

    };

    // التحقق من صحة البيانات

    if (
        product.name === "" ||
        product.category === "" ||
        !Number.isFinite(product.price) ||
        product.price <= 0 ||
        !Number.isInteger(product.quantity) ||
        product.quantity <= 0
    ) {

        showMessage("Please enter correct data", "danger");

        return;

    }

    // قراءة الصورة الجديدة (لو اتختارت)

    const file = productImage.files[0];

    if (file) {

        if (!file.type.startsWith("image/")) {
            showMessage("Please choose an image file", "danger");
            return;
        }

        if (file.size > 500 * 1024) {
            showMessage("Image is too large (max 500KB)", "danger");
            return;
        }

        try {
            product.image = await readImage(file);
        } catch (error) {
            showMessage("Could not read the image", "danger");
            return;
        }

    }

    // إضافة أو تعديل

    if (updateIndex === null) {

        createProduct(product);

    } else {

        updateProduct(product);

    }

    // حفظ مع حماية من امتلاء localStorage

    try {

        saveProducts();

    } catch (error) {

        showMessage("Storage is full, use a smaller image", "danger");

        return;

    }

    clearForm();

    displayProducts();

});

// =====================================
// 12. تفريغ الفورم
// =====================================

function clearForm() {

    productForm.reset();

    updateIndex = null;

    formTitle.textContent = "Add New Product";

    submitBtn.textContent = "Add Product";
    currentImage = "";

imageHint.textContent = "";

    // إخفاء زرار الإلغاء

    cancelBtn.style.display = "none";

}

// =====================================
// 13. تجهيز المنتج للتعديل
// =====================================

function editProduct(index) {

    const product = Products[index];

    productName.value = product.name;

    productCategory.value = product.category;

    productPrice.value = product.price;

    productQuantity.value = product.quantity;

    productDescription.value = product.description;

        image: currentImage   // الصورة الحالية (في التعديل) أو فاضية


imageHint.textContent = currentImage
    ? "Current image will be kept unless you choose a new one"
    : "";

    updateIndex = index;

    formTitle.textContent = "Update Product";

    submitBtn.textContent = "Update Product";

    // إظهار زرار الإلغاء

    cancelBtn.style.display = "inline-block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
    

}

// =====================================
// 14. حذف منتج
// =====================================

function deleteProduct(index) {

    if (confirm("Are you sure you want to delete this product?")) {

        Products.splice(index, 1);

        saveProducts();

        displayProducts();

        showMessage("Product deleted successfully", "success");

        // لو كنت بتعدل منتج وتم حذفه

        if (updateIndex === index) {
            clearForm();
        }

    }

}

// =====================================
// 15. حذف جميع المنتجات
// =====================================

// =====================================
// 19. الانتقال لصفحة عرض المنتجات
// =====================================

const nextBtn = document.getElementById("nextBtn");

nextBtn.addEventListener("click", function() {

    // لو مفيش منتجات منروحش للصفحة التانية
    if (Products.length === 0) {
        showMessage("Add at least one product first", "warning");
        return;
    }

    window.location.href = "ViewProduct.html";

});


deleteAllBtn.addEventListener("click", function() {

    if (confirm("Delete all products?")) {

        Products = [];

        saveProducts();

        clearForm();

        displayProducts();

        showMessage("All products deleted", "success");

    }

});

// =====================================
// 16. زر إلغاء التعديل
// =====================================

cancelBtn.addEventListener("click", function() {

    clearForm();

    showMessage("Update cancelled", "warning");

});

// =====================================
// 17. إحصائيات المنتجات
// =====================================

function updataStatistucs() {

    // إجمالي عدد المنتجات

    const totalProducts = Products.length;

    // إجمالي الكميات

    const totalQuantity = Products.reduce(function(total, product) {

        return total + product.quantity;

    }, 0);

    // إجمالي قيمة المخزون

    const totalValue = Products.reduce(function(total, product) {

        return total + (product.quantity * product.price);

    }, 0);

    // عرض النتائج داخل الكروت

    document.getElementById("totalProducts").textContent = totalProducts;

    document.getElementById("totalQuantity").textContent = totalQuantity;

    document.getElementById("totalValue").textContent =
        totalValue.toFixed(2) + " EGP";

}

// =====================================
// 18. تشغيل الصفحة
// =====================================

displayProducts();

cancelBtn.style.display = "none";

