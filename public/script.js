document.addEventListener('DOMContentLoaded', () => {
    const matricInput = document.getElementById('matricInput');
    const submitButton = document.getElementById('submitButton');
    const outputDiv = document.getElementById('output');

    const esc = (value) => String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    async function getResult() {
        const matricNo = matricInput.value.trim();
        if (!matricNo) {
            outputDiv.innerHTML = '<p>Please enter a valid Matric No.</p>';
            return;
        }

        submitButton.disabled = true;
        outputDiv.innerHTML = '<p>Retrieving result...</p>';

        try {
            const response = await fetch(`/api/result/${encodeURIComponent(matricNo)}`, {
                method: 'GET',
                headers: { 'Accept': 'application/json' }
            });
            const result = await response.json().catch(() => ({}));

            if (response.ok) {
                outputDiv.innerHTML = `
                    <table class="result-table">
                        <thead><tr>
                            <th>Matric No</th><th>Name</th><th>CA/40</th>
                            <th>Q1/30</th><th>Q2/30</th><th>Q3/30</th>
                            <th>Total/90</th><th>Total/60</th><th>Total/100</th>
                        </tr></thead>
                        <tbody><tr>
                            <td>${esc(result['Matric No'])}</td>
                            <td>${esc(result.Name)}</td>
                            <td>${esc(result['CA/40'])}</td>
                            <td>${esc(result['Q1/30'])}</td>
                            <td>${esc(result['Q2/30'])}</td>
                            <td>${esc(result['Q3/30'])}</td>
                            <td>${esc(result['Total/90'])}</td>
                            <td>${esc(result['Total/60'])}</td>
                            <td>${esc(result['Total/100'])}</td>
                        </tr></tbody>
                        <tfoot><tr><td colspan="9" class="examiner-cell">
                            <strong>Prof. Sunday ADETONA</strong><br>EEG825 Examiner
                        </td></tr></tfoot>
                    </table>`;
            } else if (response.status === 404) {
                outputDiv.innerHTML = '<p>Matric No not found. Please check and try again.</p>';
            } else {
                outputDiv.innerHTML = `<p>${esc(result.message || 'Unable to retrieve the result.')}</p>`;
            }
        } catch (error) {
            console.error('Error fetching results:', error);
            outputDiv.innerHTML = '<p>An error occurred while fetching the results. Please try again later.</p>';
        } finally {
            submitButton.disabled = false;
        }
    }

    submitButton.addEventListener('click', getResult);
    matricInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') getResult();
    });
});
