const tickets = {
  "WD-T1-101": {
    name: "Aditi Rao",
    tier: "General",
    used: false
  },

  "WD-T1-102": {
    name: "Kabir Shah",
    tier: "VIP",
    used: false
  },

  "WD-T1-103": {
    name: "Neel Verma",
    tier: "General",
    used: false
  },

  "WD-T1-104": {
    name: "Priya Nair",
    tier: "Backstage",
    used: true,
    usedAt: "6:42 PM"
  },

  "WD-T1-105": {
    name: "Arjun Iyer",
    tier: "General",
    used: false
  },

  "WD-T1-106": {
    name: "Sana Sheikh",
    tier: "VIP",
    used: false
  },

  "WD-T1-107": {
    name: "Rohan Bhatt",
    tier: "General",
    used: false
  },

  "WD-T1-108": {
    name: "Meera Joshi",
    tier: "General",
    used: true,
    usedAt: "6:51 PM"
  },

  "WD-T1-109": {
    name: "Dev Malhotra",
    tier: "VIP",
    used: false
  },

  "WD-T1-151": {
    name: "Ishaan Kapoor",
    tier: "General",
    used: false
  }
};


const tierColors = {
  "General": "text-muted border-line",
  "VIP": "text-vip border-vip/40",
  "Backstage": "text-dupe border-dupe/40"
};


const codeInput = document.getElementById('codeInput');
const resultWrap = document.getElementById('resultWrap');
const logBody = document.getElementById('logBody');


// Stats
const statTotal = document.getElementById('statTotal');
const statChecked = document.getElementById('statChecked');
const statRemaining = document.getElementById('statRemaining');


// Update statistics
function updateStats() {

  const total = Object.keys(tickets).length;

  const checked =
    Object.values(tickets)
      .filter(t => t.used)
      .length;

  statTotal.textContent = total;
  statChecked.textContent = checked;
  statRemaining.textContent = total - checked;
}


// Current time
function nowTime() {

  return new Date().toLocaleTimeString(
    'en-US',
    {
      hour: 'numeric',
      minute: '2-digit'
    }
  );
}


// Display ticket result
function renderStub(status, code, ticket) {

  let stampText;
  let stampColor;
  let borderColor;
  let subtext;


  if (status === 'valid') {

    stampText = 'APPROVED';
    stampColor = 'text-valid border-valid';
    borderColor = 'border-valid/50';
    subtext = 'Entry recorded';

  }

  else if (status === 'dupe') {

    stampText = 'ALREADY USED';
    stampColor = 'text-dupe border-dupe';
    borderColor = 'border-dupe/50';

    subtext = `Checked in at ${ticket.usedAt}`;

  }

  else {

    stampText = 'DENIED';
    stampColor = 'text-invalid border-invalid';
    borderColor = 'border-invalid';

    subtext = 'Code not recognized';
  }


  resultWrap.innerHTML = `

    <div class="stub w-full max-w-sm rounded-lg border-2
      ${borderColor} bg-ink px-6 py-5 stamp-anim">

      <div class="notch"
        style="top:-11px; left:-13px;">
      </div>

      <div class="notch"
        style="bottom:-11px; left:-13px;">
      </div>


      <div class="flex justify-between items-start">

        <div>

          <p class="text-xs text-muted uppercase
            tracking-widest mb-1">

            ${status === 'invalid'
              ? 'Unknown code'
              : 'Ticket'}

          </p>

          <p class="font-mono text-xl font-medium">
            ${code}
          </p>

          ${ticket
            ? `<p class="text-sm text-muted mt-1">
                ${ticket.name}
               </p>`
            : ''}

        </div>


        <div class="stamp border-2 ${stampColor}
          rounded px-3 py-1 font-display font-bold
          text-xs tracking-wider whitespace-nowrap">

          ${stampText}

        </div>

      </div>


      <div class="mt-4 pt-4 border-t border-dashed
        border-line flex items-center justify-between">

        <p class="text-xs text-muted">
          ${subtext}
        </p>

        ${ticket
          ? `<span class="text-xs font-medium px-2
              py-0.5 rounded border
              ${tierColors[ticket.tier]}">
              ${ticket.tier}
             </span>`
          : ''}

      </div>

    </div>
  `;
}


// Add record to check-in log
function addLogRow(code, ticket, status) {

  const row = document.createElement('tr');

  row.className =
    'border-b border-line/60 row-flash';


  const statusPill =
    status === 'valid'

      ? `<span class="text-xs font-medium px-2
          py-0.5 rounded bg-valid/15 text-valid">
          Checked in
         </span>`

      : status === 'dupe'

      ? `<span class="text-xs font-medium px-2
          py-0.5 rounded bg-dupe/15 text-dupe">
          Duplicate
         </span>`

      : `<span class="text-xs font-medium px-2
          py-0.5 rounded bg-invalid/15 text-invalid">
          Denied
         </span>`;


  row.innerHTML = `

    <td class="px-5 py-3 font-mono text-xs">
      ${code}
    </td>

    <td class="px-5 py-3">
      ${ticket ? ticket.name : '—'}
    </td>

    <td class="px-5 py-3 text-xs
      ${ticket ? '' : 'text-muted'}">

      ${ticket ? ticket.tier : '—'}

    </td>

    <td class="px-5 py-3 text-xs
      text-muted font-mono">

      ${nowTime()}

    </td>

    <td class="px-5 py-3">
      ${statusPill}
    </td>

  `;


  logBody.prepend(row);
}


// Validate ticket
function validate() {

  const raw =
    codeInput.value.trim().toUpperCase();


  if (!raw) return;


  const ticket = tickets[raw];


  // Invalid ticket
  if (!ticket) {

    renderStub(
      'invalid',
      raw,
      null
    );

    addLogRow(
      raw,
      null,
      'invalid'
    );

  }

  // Already used ticket
  else if (ticket.used) {

    renderStub(
      'dupe',
      raw,
      ticket
    );

    addLogRow(
      raw,
      ticket,
      'dupe'
    );

  }

  // Valid ticket
  else {

    ticket.used = true;

    ticket.usedAt = nowTime();


    renderStub(
      'valid',
      raw,
      ticket
    );

    addLogRow(
      raw,
      ticket,
      'valid'
    );


    updateStats();
  }


  codeInput.value = '';

  codeInput.focus();
}


// Manual validation
document
  .getElementById('scanForm')
  .addEventListener(
    'submit',
    e => {

      e.preventDefault();

      validate();

    }
  );


// Sample ticket buttons
document
  .querySelectorAll('.sample-btn')
  .forEach(btn => {

    btn.addEventListener(
      'click',
      () => {

        codeInput.value =
          btn.dataset.fill;

        validate();

      }
    );

  });


// ==========================================
// QR SCANNER
// ==========================================

let html5QrcodeScanner;

const qrReaderDiv =
  document.getElementById('qr-reader');

const toggleScannerBtn =
  document.getElementById(
    'toggleScannerBtn'
  );

const scannerBtnText =
  document.getElementById(
    'scannerBtnText'
  );

let isScanning = false;


// Start / Stop QR scanner
toggleScannerBtn.addEventListener(
  'click',
  () => {

    if (!isScanning) {

      // Show scanner
      qrReaderDiv.classList.remove(
        'hidden'
      );

      scannerBtnText.textContent =
        'Stop QR Scanner';


      // Create scanner
      html5QrcodeScanner =
        new Html5QrcodeScanner(

          "qr-reader",

          {
            fps: 10,

            qrbox: {
              width: 250,
              height: 250
            }
          },

          false
        );


      // Scan QR code
      html5QrcodeScanner.render(

        (decodedText) => {

          // Stop scanner
          html5QrcodeScanner.clear();


          qrReaderDiv.classList.add(
            'hidden'
          );


          scannerBtnText.textContent =
            'Start QR Scanner';


          isScanning = false;


          // Put scanned ticket code
          codeInput.value =
            decodedText;


          // Validate ticket
          validate();

        },


        (error) => {

          // Ignore normal scanning errors

        }

      );


      isScanning = true;

    }

    else {

      // Stop scanner
      html5QrcodeScanner.clear();

      qrReaderDiv.classList.add(
        'hidden'
      );

      scannerBtnText.textContent =
        'Start QR Scanner';

      isScanning = false;

    }

  }
);


// ==========================================
// CLOCK
// ==========================================

function tickClock() {

  document.getElementById(
    'clock'
  ).textContent =

    new Date().toLocaleTimeString(
      'en-US',
      {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit'
      }
    );
}


tickClock();

setInterval(
  tickClock,
  1000
);


// Initialize
updateStats();

codeInput.focus();
