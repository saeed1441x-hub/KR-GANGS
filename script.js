/*
 * إعدادات الموقع — عدّل مفاتيح المرور هنا قبل النشر.
 * تنبيه: الموقع ثابت على GitHub Pages، لذلك مفاتيح المرور وبيانات localStorage
 * ليست حماية حقيقية ويمكن الاطلاع عليها من أدوات المطور. لا تضع بيانات حساسة.
 */
const SITE_CONFIG = {
  passcodes: {
    DARK: 'CHANGE-DARK-PASSCODE',
    PABLO: 'CHANGE-PABLO-PASSCODE',
    TRICKSTER: 'CHANGE-TRICKSTER-PASSCODE'
  },
  leadershipPasscode: 'CHANGE-LEADERSHIP-PASSCODE',
  storagePrefix: 'kr-gangs-members-v1:',
  // أضف صور المركبات إلى images/ بنفس أسماء الملفات أدناه.
  vehicleImages: {
    caprice: 'images/caprice.jpg',
    van: 'images/van.jpg',
    sequoia: 'images/sequoia.jpg',
    landCruiser2024: 'images/land-cruiser-2024.jpg'
  }
};

const DEPARTMENTS = [
  { name: 'حرس القيادات الإجرامية', icon: '⬡', description: 'الجهة النخبوية المسؤولة عن تأمين وحماية قيادات العصابات، مرافقتهم في التحركات الرسمية والميدانية، وتأمين المقرات والمنشآت الإجرامية الحيوية من أي تهديد.' },
  { name: 'الشؤون الإجرامية', icon: '▤', description: 'الجهة التنظيمية المسؤولة عن تدقيق وتصحيح سجلات الأعضاء، متابعة الانضباط العام، رصد المخالفات السلوكية وتطبيق العقوبات الإدارية وفق اللوائح.' },
  { name: 'التحقيقات الإجرامية', icon: '⌕', description: 'الجهة المختصة بإجراء التحقيقات السرية والميدانية، جمع الأدلة والمعلومات، واستجواب الأعضاء عند طلب الاستقالة أو في القضايا الداخلية الحساسة.' },
  { name: 'التدريبات الإجرامية', icon: '◉', description: 'الجهة المسؤولة عن استقبال المقبولين مبدئياً، إعداد البرامج التدريبية المكثفة، وتأهيل الأعضاء ميدانياً وتكتيكياً قبل اعتمادهم رسمياً.' }
];
const STAFF = [
  { name: 'إدارة حرس القيادات الإجرامية', description: 'الطاقم الإداري المشرف على توزيع الحراسات، جدولة نوبات التأمين، ومراقبة جاهزية الحرس.' },
  { name: 'إدارة التدريبات الإجرامية', description: 'الطاقم الإداري المسؤول عن تنفيذ برامج التدريب الميداني وتقييم كفاءة المتدربين.' },
  { name: 'إدارة التحقيقات الإجرامية', description: 'الطاقم الإداري المسؤول عن جمع الاستخبارات، أرشفة ملفات القضايا، ودعم التحقيقات الداخلية.' },
  { name: 'إدارة الشؤون الإجرامية', description: 'الطاقم الإداري المسؤول عن تنظيم شؤون الأعضاء، تحديث السجلات، وتسيير المهام اليومية.' }
];
const LEADS = [
  { name: 'حرس القيادات الإجرامية', lead: 'مسؤول حرس القيادات الإجرامية', deputy: 'نائب مسؤول حرس القيادات الإجرامية', leadDescription: 'المشرف الأول على خطط الحماية الشخصية وتأمين القيادات والمنشآت.', deputyDescription: 'مساعد المسؤول في إدارة فرق الحراسة الميدانية وسد النقص عند غيابه.' },
  { name: 'التدريبات الإجرامية', lead: 'مسؤول التدريبات الإجرامية', deputy: 'نائب مسؤول التدريبات الإجرامية', leadDescription: 'المشرف على خطط إعداد الأعضاء وتطوير مهاراتهم القتالية والميدانية.', deputyDescription: 'مساعد مسؤول التدريبات في تجهيز الدورات التدريبية ومتابعة أداء المستجدين.' },
  { name: 'التحقيقات الإجرامية', lead: 'مسؤول التحقيقات الإجرامية', deputy: 'نائب مسؤول التحقيقات الإجرامية', leadDescription: 'المشرف على عمليات جمع المعلومات، الاستطلاع، والتحقيقات السرية وقضايا الاستقالة.', deputyDescription: 'مساعد مسؤول التحقيقات في رصد المعلومات، متابعة البلاغات، وإدارة جلسات الاستجواب.' },
  { name: 'الشؤون الإجرامية', lead: 'مسؤول الشؤون الإجرامية', deputy: 'نائب مسؤول الشؤون الإجرامية', leadDescription: 'المشرف على التنظيم الداخلي، اعتماد السجلات، وإدارة شؤون الأعضاء الإدارية والانضباطية.', deputyDescription: 'مساعد مسؤول الشؤون في ترتيب الملفات، متابعة الحضور، وتسيير الأعمال اليومية.' }
];
const MEMBERS_DEPARTMENTS = [
  { name: 'حرس القيادات الإجرامية', description: 'الأعضاء المكلفون بمرافقة القيادات وحماية المنشآت الإجرامية.' },
  { name: 'التدريبات الإجرامية', description: 'الأعضاء والكوادر الخاضعون للتدريب والمهام الميدانية.' },
  { name: 'التحقيقات الإجرامية', description: 'الأعضاء المختصون بجمع الأدلة والمعلومات والتحري.' },
  { name: 'الشؤون الإجرامية', description: 'الأعضاء المختصون بمتابعة السجلات والالتزام الداخلي.' }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeText = (value) => String(value ?? '');
let selectedGang = null;
let toastTimer;

function infoCard(title, description, icon = '◈', extraClass = '') {
  const article = document.createElement('article');
  article.className = `info-card ${extraClass}`.trim();
  const iconNode = document.createElement('span'); iconNode.className = 'card-icon'; iconNode.textContent = icon;
  const heading = document.createElement('h4'); heading.textContent = title;
  const text = document.createElement('p'); text.textContent = description;
  article.append(iconNode, heading, text);
  return article;
}
function renderContentCards() {
  const departmentRoot = $('#departmentCards');
  DEPARTMENTS.forEach(item => departmentRoot.append(infoCard(item.name, item.description, item.icon)));
  const staffRoot = $('#staffCards');
  STAFF.forEach(item => staffRoot.append(infoCard(item.name, item.description, '▧')));
  const leadsRoot = $('#leadCards');
  LEADS.forEach(item => {
    const card = document.createElement('article'); card.className = 'info-card lead-card';
    const title = document.createElement('h4'); title.textContent = item.name;
    const pair = document.createElement('div'); pair.className = 'lead-pair';
    [[item.lead, item.leadDescription], [item.deputy, item.deputyDescription]].forEach(([name, description]) => {
      const person = document.createElement('div'); person.className = 'lead-person';
      const label = document.createElement('span'); label.textContent = name;
      const text = document.createElement('p'); text.textContent = description;
      person.append(label, text); pair.append(person);
    });
    card.append(title, pair); leadsRoot.append(card);
  });
  const hierarchyLeads = $('#hierarchyLeads');
  LEADS.forEach(item => {
    const card = document.createElement('article'); card.className = 'hierarchy-card';
    const title = document.createElement('h4'); title.textContent = item.name;
    const p1 = document.createElement('p'); p1.innerHTML = `<b>${escapeText(item.lead)}</b> — ${escapeText(item.leadDescription)}`;
    const p2 = document.createElement('p'); p2.innerHTML = `<b>${escapeText(item.deputy)}</b> — ${escapeText(item.deputyDescription)}`;
    card.append(title, p1, p2); hierarchyLeads.append(card);
  });
  const hierarchyStaff = $('#hierarchyStaff');
  STAFF.forEach(item => hierarchyStaff.append(infoCard(item.name, item.description, '▧')));
  const hierarchyMembers = $('#hierarchyMembers');
  MEMBERS_DEPARTMENTS.forEach(item => hierarchyMembers.append(infoCard(item.name, item.description, '◈')));
}
function storageKey(gang) { return SITE_CONFIG.storagePrefix + gang; }
function loadMembers(gang) {
  try { const data = JSON.parse(localStorage.getItem(storageKey(gang)) || '[]'); return Array.isArray(data) ? data : []; }
  catch { return []; }
}
function saveMembers(gang, members) { localStorage.setItem(storageKey(gang), JSON.stringify(members)); }
function showToast(message) {
  const toast = $('#toast'); toast.textContent = message; toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}
function openGang(gang) {
  selectedGang = gang;
  $('#dialogGangName').textContent = gang;
  $('#passcodeInput').value = '';
  $('#passcodeError').textContent = '';
  $('#accessDialog').showModal();
  setTimeout(() => $('#passcodeInput').focus(), 50);
}
function verifyPasscode(event) {
  event.preventDefault();
  const entered = $('#passcodeInput').value;
  const allowed = entered === SITE_CONFIG.passcodes[selectedGang] || entered === SITE_CONFIG.leadershipPasscode;
  if (!allowed) { $('#passcodeError').textContent = 'مفتاح المرور غير صحيح. حاول مرة أخرى.'; return; }
  $('#accessDialog').close();
  $('#activeGangName').textContent = selectedGang;
  $('#membersPanel').hidden = false;
  renderMembers();
  $('#membersPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function cellInput(value, placeholder, type = 'text') {
  const input = document.createElement('input'); input.type = type; input.value = escapeText(value); input.placeholder = placeholder; input.maxLength = 180; return input;
}
function renderMembers() {
  const tbody = $('#membersTableBody'); tbody.replaceChildren();
  const members = loadMembers(selectedGang);
  $('#memberCount').textContent = `${members.length} أعضاء`;
  $('#emptyState').hidden = members.length !== 0;
  members.forEach((member, index) => {
    const row = document.createElement('tr');
    const discord = document.createElement('td'); discord.append(cellInput(member.discord, 'اسم Discord'));
    const roblox = document.createElement('td'); roblox.append(cellInput(member.roblox, 'اسم Roblox'));
    const rank = document.createElement('td'); rank.append(cellInput(member.rank, 'الرتبة'));
    const activity = document.createElement('td');
    const select = document.createElement('select');
    ['متفاعل', 'غير متفاعل', 'قيد المراجعة'].forEach(status => { const option = document.createElement('option'); option.value = status; option.textContent = status; option.selected = member.activity === status; select.append(option); });
    activity.append(select);
    const notes = document.createElement('td'); notes.append(cellInput(member.notes, 'ملاحظات'));
    const actions = document.createElement('td'); const actionWrap = document.createElement('div'); actionWrap.className = 'row-actions';
    const save = document.createElement('button'); save.type = 'button'; save.textContent = 'حفظ'; save.addEventListener('click', () => updateMember(index, row));
    const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = 'حذف'; remove.className = 'delete-row'; remove.addEventListener('click', () => deleteMember(index));
    actionWrap.append(save, remove); actions.append(actionWrap);
    row.append(discord, roblox, rank, activity, notes, actions);
    row.querySelector('td:nth-child(4) select').className = 'member-activity';
    tbody.append(row);
  });
}
function updateMember(index, row) {
  const members = loadMembers(selectedGang);
  const cells = row.querySelectorAll('td');
  members[index] = { discord: cells[0].querySelector('input').value.trim(), roblox: cells[1].querySelector('input').value.trim(), rank: cells[2].querySelector('input').value.trim(), activity: cells[3].querySelector('select').value, notes: cells[4].querySelector('input').value.trim() };
  try { saveMembers(selectedGang, members); showToast('تم حفظ بيانات العضو.'); }
  catch { showToast('تعذر الحفظ. تحقق من مساحة التخزين في المتصفح.'); }
}
function deleteMember(index) {
  if (!window.confirm('هل تريد حذف هذا العضو من هذه القائمة؟')) return;
  const members = loadMembers(selectedGang); members.splice(index, 1); saveMembers(selectedGang, members); renderMembers(); showToast('تم حذف العضو.');
}
function addMember() {
  const members = loadMembers(selectedGang);
  members.push({ discord: '', roblox: '', rank: '', activity: 'قيد المراجعة', notes: '' });
  saveMembers(selectedGang, members); renderMembers();
  const last = $('#membersTableBody tr:last-child'); last?.querySelector('td input')?.focus();
}
function exportMembers() {
  const data = JSON.stringify({ gang: selectedGang, members: loadMembers(selectedGang) }, null, 2);
  const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = `kr-gangs-${selectedGang.toLowerCase()}-members.json`; anchor.click(); URL.revokeObjectURL(url);
}
function importMembers(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      const list = Array.isArray(parsed) ? parsed : parsed.members;
      if (!Array.isArray(list) || !list.every(item => item && typeof item === 'object')) throw new Error('invalid');
      const cleaned = list.map(item => ({ discord: String(item.discord || ''), roblox: String(item.roblox || ''), rank: String(item.rank || ''), activity: ['متفاعل', 'غير متفاعل', 'قيد المراجعة'].includes(item.activity) ? item.activity : 'قيد المراجعة', notes: String(item.notes || '') }));
      saveMembers(selectedGang, cleaned); renderMembers(); showToast('تم استيراد القائمة إلى العصابة الحالية.');
    } catch { showToast('ملف JSON غير صالح أو لا يحتوي على قائمة أعضاء.'); }
    $('#importMembers').value = '';
  };
  reader.readAsText(file);
}
function setupNavigation() {
  const toggle = $('#menuToggle'), nav = $('#mainNav');
  toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); });
  $$('.main-nav a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }));
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) $$('.main-nav a').forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`)); }), { rootMargin: '-30% 0px -60% 0px' });
  $$('main section[id]').forEach(section => observer.observe(section));
}
function setupVehicleImages() {
  const map = [SITE_CONFIG.vehicleImages.caprice, SITE_CONFIG.vehicleImages.van, SITE_CONFIG.vehicleImages.sequoia, SITE_CONFIG.vehicleImages.landCruiser2024];
  $$('.vehicle-image img').forEach((img, index) => { img.src = map[index]; img.addEventListener('error', () => { img.style.display = 'none'; img.parentElement.classList.add('image-missing'); }, { once: true }); });
}
function init() {
  renderContentCards(); setupNavigation(); setupVehicleImages();
  $('#year').textContent = new Date().getFullYear();
  $$('.gang-card').forEach(button => button.addEventListener('click', () => openGang(button.dataset.gang)));
  $('#accessForm').addEventListener('submit', verifyPasscode);
  $('#closeMembers').addEventListener('click', () => { $('#membersPanel').hidden = true; selectedGang = null; });
  $('#addMember').addEventListener('click', addMember);
  $('#exportMembers').addEventListener('click', exportMembers);
  $('#importMembers').addEventListener('change', event => importMembers(event.target.files?.[0]));
  $('#passcodeInput').addEventListener('input', () => { $('#passcodeError').textContent = ''; });
}
document.addEventListener('DOMContentLoaded', init);
