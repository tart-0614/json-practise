document.addEventListener('DOMContentLoaded', function() {
    fetch('data/product.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('ネットワークエラーまたはファイルが見つかりません');
            }
            return response.json();
        })
        .then(products => {
            const productTable = document.getElementById('productTable');

            products.forEach(product => {
                const tableRow = document.createElement('tr');

                tableRow.innerHTML = `
                    <td>${product.id}</td>
                    <td>${product.name}</td>
                    <td>${product.price}</td>
                    <td>${product.description}</td>
                `;

                productTable.appendChild(tableRow);
            });
        })
        .catch(error => {
            console.error('データの取得と表示中にエラーが発生しました:', error);
        });
});