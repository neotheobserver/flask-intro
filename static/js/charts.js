document.addEventListener('DOMContentLoaded', function () {
    
    fetch('/api/tracks')
        .then(response => response.json())
        .then(data => {
          
            const scatterData = {
                datasets: [{
                    label: 'Danceability vs Energy',
                    data: data.map(artist => ({
                        x: artist.danceability,
                        y: artist.energy,
                        name: artist.name,
                        tempo: artist.tempo
                    })),
                    backgroundColor: 'rgba(0, 123, 255, 0.5)',
                    pointRadius: 5
                }]
            };

            const scatterChart = new Chart(document.getElementById('scatterChart'), {
                type: 'scatter',
                data: scatterData,
                options: {
                    scales: {
                        x: {
                            title: { display: true, text: 'Danceability' },
                            min: 0,
                            max: 1
                        },
                        y: {
                            title: { display: true, text: 'Energy' },
                            min: 0,
                            max: 1
                        }
                    },
                    plugins: {
                        title: { display: true, text: 'Danceability vs Energy' },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    const point = context.raw;
                                    return `Name: ${point.name}, Tempo: ${point.tempo}`;
                                }
                            }
                        }
                    }
                }
            });

            const tempoData = data.map(artist => artist.tempo);
            const bins = 20;
            const minTempo = Math.min(...tempoData);
            const maxTempo = Math.max(...tempoData);
            const binWidth = (maxTempo - minTempo) / bins;
            const binEdges = Array.from({ length: bins + 1 }, (_, i) => minTempo + i * binWidth);
            const histogramData = Array(bins).fill(0);

            tempoData.forEach(tempo => {
                for (let i = 0; i < bins; i++) {
                    if (tempo >= binEdges[i] && tempo < binEdges[i + 1]) {
                        histogramData[i]++;
                        break;
                    }
                }
            });

            const histogramChart = new Chart(document.getElementById('histogramChart'), {
                type: 'bar',
                data: {
                    labels: binEdges.slice(0, -1).map(edge => edge.toFixed(1)),
                    datasets: [{
                        label: 'Tempo Distribution',
                        data: histogramData,
                        backgroundColor: 'rgba(0, 123, 255, 0.5)',
                        borderColor: 'rgba(0, 123, 255, 1)',
                        borderWidth: 1
                    }]
                },
                options: {
                    scales: {
                        x: { title: { display: true, text: 'Tempo' } },
                        y: { title: { display: true, text: 'Count' } }
                    },
                    plugins: {
                        title: { display: true, text: 'Distribution of Tempo' }
                    }
                }
            });
        })
        .catch(error => console.error('Error fetching track data:', error));
});