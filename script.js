function calcular() {
    const L = parseFloat(document.getElementById('lambda').value);
    const M = parseFloat(document.getElementById('mu').value);
    const resDiv = document.getElementById('resultados');
    resDiv.innerHTML = "";

    // Validación de estabilidad
    if (L >= M) {
        resDiv.innerHTML = `
            <div class="alert">
                ⚠️ ERROR: El sistema es inestable. λ (${L}) debe ser menor que μ (${M})
                para que la cola no crezca infinitamente.
            </div>`;
        return;
    }

    // 1. Utilización (rho)
    const rho = L / M;
    resDiv.innerHTML += crearPaso(
        "Utilización del Sistema (ρ)",
        "ρ = λ / μ",
        `${L} / ${M} = ${rho.toFixed(2)}`,
        `El cajero estará ocupado el ${(rho * 100).toFixed(0)}% del tiempo.`
    );

    // 2. Clientes en el sistema (L)
    const l_total = L / (M - L);
    resDiv.innerHTML += crearPaso(
        "Número promedio en el sistema (L)",
        "L = λ / (μ - λ)",
        `${L} / (${M} - ${L}) = ${L} / ${M - L} = ${l_total.toFixed(2)}`,
        `Hay en promedio ${l_total.toFixed(2)} clientes totales (siendo atendidos + esperando).`
    );

    // 3. Clientes en cola (Lq)
    const lq = (L ** 2) / (M * (M - L));
    resDiv.innerHTML += crearPaso(
        "Clientes esperando en cola (Lq)",
        "Lq = λ² / [μ(μ - λ)]",
        `${L}² / [${M}(${M} - ${L})] = ${L * L} / [${M}(${M - L})] = ${lq.toFixed(2)}`,
        `Hay un promedio de ${lq.toFixed(2)} clientes en la fila.`
    );

    // 4. Tiempo en cola (Wq)
    const wq = L / (M * (M - L));
    const wq_min = wq * 60;
    resDiv.innerHTML += crearPaso(
        "Tiempo promedio en cola (Wq)",
        "Wq = λ / [μ(μ - λ)]",
        `${L} / [${M}(${M} - ${L})] = ${wq.toFixed(3)} horas`,
        `Un cliente espera ${wq.toFixed(3)} h. Convertimos a minutos: ${wq.toFixed(3)} * 60 = <b>${wq_min.toFixed(0)} minutos</b>.`
    );
}

function crearPaso(titulo, formula, desarrollo, explicacion) {
    return `
        <div class="procedure-step">
            <strong>${titulo}:</strong><br>
            <div class="math-block">Fórmula: ${formula}</div>
            <div class="math-block">Sustituyendo: ${desarrollo}</div>
            <p>💡 ${explicacion}</p>
        </div>`;
}