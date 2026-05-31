import { writeFileSync } from "fs"
import { fib } from "./fibonacci.js"

const results: { n: number, ms: number }[] = []

for (let n = 0; n <= 10000; n++) {
    const start = performance.now()
    fib(n)
    const end = performance.now()
    results.push({ n, ms: end - start })
}

const labels = results.map(r => r.n)
const data = results.map(r => r.ms.toFixed(4))

const html = `
<!DOCTYPE html>
<html>

<head>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>

<body>
    <canvas id="chart"></canvas>
    <script>
        new Chart(document.getElementById('chart'), {
            type: 'line',
            data: {
                labels: ${JSON.stringify(labels)},
                datasets: [{
                    label: 'Fibonacci execution time (ms)',
                    data: ${JSON.stringify(data)},
                    borderColor: 'rgb(75, 192, 192)',
                    tension: 0.1
                }]
            }
        });
    </script>
</body>

</html>
`

writeFileSync('./src/fibonacci/benchmark.html', html);