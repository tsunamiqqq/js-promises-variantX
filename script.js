function checkAvailability(orderId) {
    return new Promise((resolve, reject) => {
        console.log(`[Етап 1] Перевірка наявності для замовлення #${orderId}...`);
        
        setTimeout(() => {
            const isError = Math.random() < 0.2;
            
            if (isError) {
                reject(new Error(`Товари для замовлення #${orderId} відсутні на складі.`));
            } else {
                console.log(`✓ Товари в наявності.`);
                resolve({ orderId: orderId, amount: 850 }); 
            }
        }, 1000);
    });
}

function reserveItems(orderId) {
    return new Promise((resolve, reject) => {
        console.log(`[Етап 2] Резервування товарів для замовлення #${orderId}...`);
        
        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject(new Error(`Не вдалося зарезервувати товари на складі.`));
            } else {
                console.log(`✓ Товари успішно зарезервовані.`);
                resolve(orderId);
            }
        }, 1000);
    });
}

function processPayment(orderId, amount) {
    return new Promise((resolve, reject) => {
        console.log(`[Етап 3] Обробка оплати на суму ${amount} ₴ для замовлення #${orderId}...`);
        
        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject(new Error(`Відхилено банком. Недостатньо коштів на рахунку.`));
            } else {
                console.log(`✓ Оплата успішно проведена.`);
                resolve(orderId);
            }
        }, 1500);
    });
}

function scheduleDelivery(orderId) {
    return new Promise((resolve, reject) => {
        console.log(`[Етап 4] Планування доставки для замовлення #${orderId}...`);
        
        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject(new Error(`Немає вільних кур'єрів для доставки.`));
            } else {
                console.log(`✓ Доставка успішно запланована!`);
                resolve(orderId);
            }
        }, 1000);
    });
}

const order = { id: 1024 };

console.log(`Початок обробки замовлення #${order.id}\n`);

checkAvailability(order.id)
    .then(result => {
        return reserveItems(result.orderId).then(() => result);
    })
    .then(result => {
        return processPayment(result.orderId, result.amount).then(() => result);
    })
    .then(result => {
        return scheduleDelivery(result.orderId);
    })
    .then(() => {
        console.log(`\nЗамовлення #${order.id} успішно оформлено та передано в доставку!`);
    })
    .catch(error => {
        console.error(`\nСталася помилка під час обробки: ${error.message}`);
    })
    .finally(() => {
        console.log(`\n[Очищення] Закриття з'єднання з платіжним шлюзом та базою даних...`);
    });