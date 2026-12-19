// NetGuard - Educational Network Traffic Demo

const samplePackets = [
    {
        source: "192.168.1.10",
        destination: "192.168.1.20",
        protocol: "TCP",
        size: "120 Bytes"
    },
    {
        source: "192.168.1.15",
        destination: "192.168.1.25",
        protocol: "UDP",
        size: "85 Bytes"
    },
    {
        source: "192.168.1.20",
        destination: "192.168.1.30",
        protocol: "HTTP",
        size: "250 Bytes"
    },
    {
        source: "192.168.1.30",
        destination: "192.168.1.10",
        protocol: "DNS",
        size: "90 Bytes"
    },
    {
        source: "192.168.1.25",
        destination: "192.168.1.15",
        protocol: "TCP",
        size: "180 Bytes"
    }
];

// Variables
let packetCount = 0;
let timer = null;

// HTML Elements
const totalPackets = document.getElementById("totalPackets");
const ipPackets = document.getElementById("ipPackets");
const tcpPackets = document.getElementById("tcpPackets");
const udpPackets = document.getElementById("udpPackets");

const packetTable = document.getElementById("packetTable");

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

// Protocol counters
let tcpCount = 0;
let udpCount = 0;
let ipCount = 0;

// Add sample packet
function addPacket() {

    const packet = samplePackets[
        packetCount % samplePackets.length
    ];

    packetCount++;

    ipCount++;

    if (packet.protocol === "TCP") {
        tcpCount++;
    }

    if (packet.protocol === "UDP") {
        udpCount++;
    }

    // Update statistics
    totalPackets.textContent = packetCount;
    ipPackets.textContent = ipCount;
    tcpPackets.textContent = tcpCount;
    udpPackets.textContent = udpCount;

    // Create table row
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${packetCount}</td>
        <td>${packet.source}</td>
        <td>${packet.destination}</td>
        <td>
            <span class="protocol-badge">
                ${packet.protocol}
            </span>
        </td>
        <td>${packet.size}</td>
        <td class="packet-status">Sample</td>
    `;

    packetTable.prepend(row);

    // Keep the latest 10 rows
    while (packetTable.children.length > 10) {
        packetTable.lastElementChild.remove();
    }
}

// Start demo
startBtn.addEventListener("click", function() {

    if (timer !== null) return;

    startBtn.disabled = true;
    stopBtn.disabled = false;

    if (packetCount === 0) {
        packetTable.innerHTML = "";
        addPacket();
    }

    timer = setInterval(addPacket, 1500);

});

// Stop demo
stopBtn.addEventListener("click", function() {

    clearInterval(timer);

    timer = null;

    startBtn.disabled = false;
    stopBtn.disabled = true;

});

// Reset demo
resetBtn.addEventListener("click", function() {

    clearInterval(timer);

    timer = null;

    packetCount = 0;
    tcpCount = 0;
    udpCount = 0;
    ipCount = 0;

    totalPackets.textContent = 0;
    ipPackets.textContent = 0;
    tcpPackets.textContent = 0;
    udpPackets.textContent = 0;

    packetTable.innerHTML = `
        <tr>
            <td colspan="6">
                Click Start Demo to display sample packets.
            </td>
        </tr>
    `;

    startBtn.disabled = false;
    stopBtn.disabled = true;

});

console.log("NetGuard Network Monitor Loaded Successfully!");