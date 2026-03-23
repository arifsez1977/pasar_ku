let chart;

function updateChart(count) {

    let ctx = document.getElementById('chart').getContext('2d');

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['UMKM dalam radius'],
            datasets: [{
                label: 'Jumlah UMKM',
                data: [count]
            }]
        }
    });
}
