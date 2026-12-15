const produceData = [
    {
        id: "apple",
        name: "ផ្លែប៉ោម (Apple)",
        nutrients: "វីតាមីន C, ជាតិសរសៃ (Fiber), Polyphenols",
        benefits: "ជួយរំលាយអាហារ និងរក្សាកម្រិតជាតិស្ករ",
        suitableFor: "អ្នកចង់គ្រប់គ្រងទម្ងន់ ឬបញ្ហាទល់លាមកស្រាល",
        amount: "១ ផ្លែតូច-មធ្យម ក្នុងមួយថ្ងៃ",
        interactions: "អាចកាត់បន្ថយការស្រូបយកថ្នាំមួយចំនួន បើញ៉ាំជិតពេលលេបថ្នាំ",
        bestTime: "ពេលព្រឹក ឬចន្លោះអាហារ",
        cautions: "មិនគួរញ៉ាំគ្រាប់ប៉ោម ហើយកុំញ៉ាំច្រើនពេកបើងាយហើមពោះ",
        preparation: "ញ៉ាំស្រស់ ធ្វើទឹកផ្លែឈើស្រស់ ឬអាហារសម្រន់"
    },
    {
        id: "carrot",
        name: "ការ៉ុត (Carrot)",
        nutrients: "Beta-carotene (វីតាមីន A), វីតាមីន K, ប៉ូតាស្យូម",
        benefits: "ជំនួយភ្នែក ស្បែក និងប្រព័ន្ធភាពស៊ាំ",
        suitableFor: "អ្នកមានបញ្ហាភ្នែកស្រវាំង ឬត្រូវការវីតាមីន A",
        amount: "១/២ ទៅ ១ ដើមមធ្យម ក្នុងមួយថ្ងៃ",
        interactions: "គួរប្រុងប្រយ័ត្នបើកំពុងប្រើថ្នាំព្យាបាលជំងឺថ្លើម ឬថ្នាំមួយចំនួនតាមវេជ្ជបញ្ជា",
        bestTime: "ពេលថ្ងៃ ឬរួមជាមួយអាហារមានខ្លាញ់ល្អបន្តិចដើម្បីជួយស្រូបវីតាមីន A",
        cautions: "កុំញ៉ាំច្រើនហួសកំណត់ ព្រោះអាចធ្វើឱ្យស្បែកឡើងពណ៌ទឹកក្រូចស្រាល",
        preparation: "ស្ងោរ ឆា ធ្វើទឹកការ៉ុត ឬស៊ុប"
    }
];

function renderData() {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();
    const container = document.getElementById("results");

    const filtered = produceData.filter(item =>
        item.id.toLowerCase().includes(query) || item.name.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
        container.innerHTML = "<p>រកមិនឃើញទិន្នន័យទេ។</p>";
        return;
    }

    container.innerHTML = filtered.map(item => `
        <div class="card">
            <h2>${item.name}</h2>
            <p><strong>មានសារធាតុអី្វខ្លះ៖</strong> ${item.nutrients}</p>
            <p><strong>ជំនួយអី្វខ្លះ៖</strong> ${item.benefits}</p>
            <p><strong>ស័ក្តិសមនឹងអ្នកជំងឺអី្វ៖</strong> ${item.suitableFor}</p>
            <p><strong>បរិមាណគួរញ៉ាំ៖</strong> ${item.amount}</p>
            <p><strong>ប្រតិកម្មជាមួយអី្វខ្លះ៖</strong> ${item.interactions}</p>
            <p><strong>គួរញ៉ាំពេលណាប្រសើរ៖</strong> ${item.bestTime}</p>
            <p><strong>ករណីប្រុងប្រយ័ត្ន៖</strong> ${item.cautions}</p>
            <p><strong>ការកែច្នៃ៖</strong> ${item.preparation}</p>
        </div>
    `).join("");
}

window.addEventListener("DOMContentLoaded", renderData);