(() => {
    const ordersKey = "clora-admin-orders";
    const suppliersKey = "clora-admin-suppliers";
    const statuses = ["Pending", "Issued", "Delivered", "Cancelled"];
    const sampleOrders = [
        { id: "order-1001", reference: "ORD-1001", sku: "CL-TEE-001", quantity: 2, unitPrice: 1800, customer: "Amaya Perera", description: "Black classic crew-neck T-shirt", status: "Pending" },
        { id: "order-1002", reference: "ORD-1002", sku: "CL-TEE-014", quantity: 1, unitPrice: 2200, customer: "Nimal Fernando", description: "White graphic T-shirt, size L", status: "Issued" },
        { id: "order-1003", reference: "ORD-1003", sku: "CL-TEE-008", quantity: 3, unitPrice: 1950, customer: "Sahan Silva", description: "Navy cotton T-shirt, assorted sizes", status: "Delivered" },
        { id: "order-1004", reference: "ORD-1004", sku: "CL-TEE-021", quantity: 1, unitPrice: 2500, customer: "Dinuki Jayasuriya", description: "Printed oversized T-shirt", status: "Cancelled" }
    ];
    const sampleSuppliers = [
        { id: "supplier-1", supplierId: "SUP-001", name: "Island Garments", number: "+94 11 234 5678", address: "45 Galle Road, Colombo 03" },
        { id: "supplier-2", supplierId: "SUP-002", name: "Cotton House", number: "+94 81 222 3456", address: "18 Peradeniya Road, Kandy" }
    ];

    function loadList(key, initialData) {
        const saved = localStorage.getItem(key);
        if (saved === null) {
            localStorage.setItem(key, JSON.stringify(initialData));
            return initialData;
        }
        const value = JSON.parse(saved);
        if (!Array.isArray(value)) {
            throw new Error(`Saved data for "${key}" is not a list.`);
        }
        return value;
    }

    let orders = loadList(ordersKey, sampleOrders);
    let suppliers = loadList(suppliersKey, sampleSuppliers);
    let currentFilter = "All";
    let searchTerm = "";
    let selectedSupplierId = null;
    let supplierEditing = false;
    let addingSupplier = false;

    const tableBody = document.getElementById("orders-table-body");
    const orderCount = document.getElementById("order-count");
    const orderSearch = document.getElementById("order-search");
    const ordersEmpty = document.getElementById("orders-empty");
    const orderDialog = document.getElementById("order-dialog");
    const orderForm = document.getElementById("order-form");
    const supplierDialog = document.getElementById("supplier-dialog");
    const supplierForm = document.getElementById("supplier-form");
    const supplierList = document.getElementById("supplier-list");

    function saveOrders() {
        localStorage.setItem(ordersKey, JSON.stringify(orders));
    }

    function saveSuppliers() {
        localStorage.setItem(suppliersKey, JSON.stringify(suppliers));
    }

    function formatPrice(value) {
        return Number(value).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function cell(row, value) {
        const element = document.createElement("td");
        element.textContent = value;
        row.appendChild(element);
        return element;
    }

    function renderOrders() {
        const visibleOrders = orders.filter(order => {
            const matchesStatus = currentFilter === "All" || order.status === currentFilter;
            const searchableFields = [
                order.reference,
                order.sku,
                order.customer,
                order.quantity,
                order.unitPrice,
                formatPrice(order.unitPrice),
                order.quantity * order.unitPrice,
                formatPrice(order.quantity * order.unitPrice),
                order.description,
                order.status
            ];
            const matchesSearch = searchTerm === "" || searchableFields.some(value =>
                String(value ?? "").toLocaleLowerCase().includes(searchTerm)
            );
            return matchesStatus && matchesSearch;
        });

        tableBody.replaceChildren();
        visibleOrders.forEach(order => {
            const row = document.createElement("tr");
            const referenceCell = document.createElement("td");
            const referenceButton = document.createElement("button");
            referenceButton.type = "button";
            referenceButton.className = "order-reference";
            referenceButton.dataset.orderId = order.id;
            referenceButton.textContent = order.reference;
            referenceButton.setAttribute("aria-label", `View order ${order.reference}`);
            referenceCell.appendChild(referenceButton);
            row.appendChild(referenceCell);

            cell(row, order.sku);
            cell(row, String(order.quantity));
            cell(row, formatPrice(order.unitPrice));
            cell(row, formatPrice(order.quantity * order.unitPrice));
            cell(row, order.customer);
            cell(row, order.description);

            const statusCell = document.createElement("td");
            const badge = document.createElement("span");
            badge.className = `status-badge status-${String(order.status).toLowerCase()}`;
            badge.textContent = order.status;
            statusCell.appendChild(badge);
            row.appendChild(statusCell);
            tableBody.appendChild(row);
        });

        orderCount.textContent = `${visibleOrders.length} ${visibleOrders.length === 1 ? "order" : "orders"}`;
        ordersEmpty.hidden = visibleOrders.length > 0;
        ordersEmpty.textContent = searchTerm
            ? "No orders match your search."
            : currentFilter === "All"
                ? "No orders yet."
                : `No ${currentFilter.toLowerCase()} orders found.`;
    }

    function openOrder(order) {
        document.getElementById("order-id").value = order.id;
        document.getElementById("order-reference").value = order.reference;
        document.getElementById("order-sku").value = order.sku;
        document.getElementById("order-quantity").value = order.quantity;
        document.getElementById("order-unit-price").value = order.unitPrice;
        document.getElementById("order-customer").value = order.customer;
        document.getElementById("order-description").value = order.description;
        document.getElementById("order-status").value = order.status;
        updateTotalPreview();
        orderDialog.showModal();
    }

    function updateTotalPreview() {
        const quantity = Number(document.getElementById("order-quantity").value) || 0;
        const unitPrice = Number(document.getElementById("order-unit-price").value) || 0;
        document.getElementById("order-total-preview").textContent = formatPrice(quantity * unitPrice);
    }

    function setSupplierFormDisabled(disabled) {
        supplierForm.querySelectorAll("input, textarea").forEach(input => {
            if (input.id !== "supplier-id") {
                input.disabled = disabled;
            }
        });
        document.getElementById("save-supplier-button").hidden = disabled;
        document.getElementById("edit-supplier-button").hidden = disabled || addingSupplier || supplierEditing;
        document.getElementById("remove-supplier-button").hidden = disabled || addingSupplier || supplierEditing;
    }

    function clearSupplierForm() {
        supplierForm.reset();
        document.getElementById("supplier-id").value = "";
        document.getElementById("supplier-id-display").value = "";
        document.getElementById("supplier-hint").textContent = "Choose a supplier to see its details.";
    }

    function showSupplier(supplier) {
        selectedSupplierId = supplier ? supplier.id : null;
        supplierList.replaceChildren();
        if (suppliers.length === 0) {
            const empty = document.createElement("li");
            empty.className = "supplier-hint";
            empty.textContent = "No suppliers yet. Add one to get started.";
            supplierList.appendChild(empty);
        }

        suppliers.forEach(item => {
            const listItem = document.createElement("li");
            const button = document.createElement("button");
            button.type = "button";
            button.className = `supplier-choice${item.id === selectedSupplierId ? " selected" : ""}`;
            button.dataset.supplierId = item.id;
            const name = document.createElement("strong");
            name.textContent = item.name;
            const id = document.createElement("span");
            id.textContent = item.supplierId;
            button.append(name, id);
            listItem.appendChild(button);
            supplierList.appendChild(listItem);
        });

        if (!supplier) {
            clearSupplierForm();
            setSupplierFormDisabled(true);
            document.getElementById("supplier-hint").textContent = "Choose a supplier to see its details.";
            return;
        }

        document.getElementById("supplier-id").value = supplier.id;
        document.getElementById("supplier-id-display").value = supplier.supplierId;
        document.getElementById("supplier-name").value = supplier.name;
        document.getElementById("supplier-number").value = supplier.number;
        document.getElementById("supplier-address").value = supplier.address;
        document.getElementById("supplier-hint").textContent = "Select Edit details to change this supplier.";
        setSupplierFormDisabled(true);
    }

    document.querySelectorAll(".filter-button").forEach(button => {
        button.addEventListener("click", () => {
            currentFilter = button.dataset.filter;
            document.querySelectorAll(".filter-button").forEach(item => {
                item.classList.toggle("active", item === button);
                item.setAttribute("aria-pressed", String(item === button));
            });
            renderOrders();
        });
    });

    orderSearch.addEventListener("input", () => {
        searchTerm = orderSearch.value.trim().toLocaleLowerCase();
        renderOrders();
    });

    tableBody.addEventListener("click", event => {
        const referenceButton = event.target.closest(".order-reference");
        if (!referenceButton) return;
        const order = orders.find(item => item.id === referenceButton.dataset.orderId);
        if (order) openOrder(order);
    });

    orderForm.addEventListener("input", event => {
        if (event.target.id === "order-quantity" || event.target.id === "order-unit-price") {
            updateTotalPreview();
        }
    });

    orderForm.addEventListener("submit", event => {
        event.preventDefault();
        if (!orderForm.reportValidity()) return;

        const order = orders.find(item => item.id === document.getElementById("order-id").value);
        if (!order) return;

        order.reference = document.getElementById("order-reference").value.trim();
        order.sku = document.getElementById("order-sku").value.trim();
        order.quantity = Number(document.getElementById("order-quantity").value);
        order.unitPrice = Number(document.getElementById("order-unit-price").value);
        order.customer = document.getElementById("order-customer").value.trim();
        order.description = document.getElementById("order-description").value.trim();
        order.status = document.getElementById("order-status").value;
        if (!statuses.includes(order.status)) {
            throw new Error("Please choose a valid order status.");
        }

        saveOrders();
        renderOrders();
        orderDialog.close();
    });

    document.getElementById("suppliers-button").addEventListener("click", () => {
        addingSupplier = false;
        supplierEditing = false;
        const firstSupplier = suppliers[0] || null;
        showSupplier(firstSupplier);
        supplierDialog.showModal();
    });

    supplierList.addEventListener("click", event => {
        const button = event.target.closest(".supplier-choice");
        if (!button) return;
        addingSupplier = false;
        supplierEditing = false;
        const supplier = suppliers.find(item => item.id === button.dataset.supplierId);
        showSupplier(supplier || null);
    });

    document.getElementById("add-supplier-button").addEventListener("click", () => {
        addingSupplier = true;
        supplierEditing = true;
        selectedSupplierId = null;
        supplierList.querySelectorAll(".supplier-choice").forEach(button => button.classList.remove("selected"));
        clearSupplierForm();
        document.getElementById("supplier-id-display").value = `SUP-${String(Date.now()).slice(-6)}`;
        document.getElementById("supplier-hint").textContent = "Enter the new supplier details, then save.";
        setSupplierFormDisabled(false);
        document.getElementById("supplier-id-display").focus();
    });

    document.getElementById("edit-supplier-button").addEventListener("click", () => {
        if (!selectedSupplierId) return;
        addingSupplier = false;
        supplierEditing = true;
        setSupplierFormDisabled(false);
        document.getElementById("supplier-hint").textContent = "Update the fields and save your changes.";
        document.getElementById("supplier-name").focus();
    });

    supplierForm.addEventListener("submit", event => {
        event.preventDefault();
        if (!supplierEditing || !supplierForm.reportValidity()) return;

        const supplier = {
            id: addingSupplier ? `supplier-${Date.now()}-${Math.random().toString(16).slice(2)}` : selectedSupplierId,
            supplierId: document.getElementById("supplier-id-display").value.trim(),
            name: document.getElementById("supplier-name").value.trim(),
            number: document.getElementById("supplier-number").value.trim(),
            address: document.getElementById("supplier-address").value.trim()
        };
        if (addingSupplier) {
            suppliers.push(supplier);
        } else {
            const index = suppliers.findIndex(item => item.id === selectedSupplierId);
            if (index === -1) return;
            suppliers[index] = supplier;
        }

        saveSuppliers();
        addingSupplier = false;
        supplierEditing = false;
        showSupplier(supplier);
    });

    document.getElementById("remove-supplier-button").addEventListener("click", () => {
        const supplier = suppliers.find(item => item.id === selectedSupplierId);
        if (!supplier || !window.confirm(`Remove ${supplier.name} from the supplier list?`)) return;
        suppliers = suppliers.filter(item => item.id !== selectedSupplierId);
        saveSuppliers();
        addingSupplier = false;
        supplierEditing = false;
        showSupplier(suppliers[0] || null);
    });

    document.querySelectorAll("[data-close-dialog]").forEach(button => {
        button.addEventListener("click", () => button.closest("dialog").close());
    });

    renderOrders();
    showSupplier(null);
})();
