// MMT Study Studio — Hybrid Offline + Optional Gemini AI Tutor Chatbot
(function () {
  const GEMINI_STORAGE_KEY = 'mmt_studio_gemini_key';

  function stripVN(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function escapeHTML(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function formatBotText(text) {
    return escapeHTML(text)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  // ---------- LIVE NETWORK MATH SOLVERS (100% OFFLINE) ----------
  function solveIPv4CIDR(ipStr, prefix) {
    const p = ipStr.split('.').map(Number);
    if (p.length !== 4 || p.some((x) => isNaN(x) || x < 0 || x > 255) || prefix < 8 || prefix > 30) return null;
    const ipInt = (((p[0] << 24) >>> 0) + (p[1] << 16) + (p[2] << 8) + p[3]) >>> 0;
    const maskInt = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    const netInt = (ipInt & maskInt) >>> 0;
    const bcastInt = (netInt | (~maskInt >>> 0)) >>> 0;
    const toIP = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');

    const maskStr = toIP(maskInt);
    const netStr = toIP(netInt);
    const bcastStr = toIP(bcastInt);
    const firstHost = toIP((netInt + 1) >>> 0);
    const lastHost = toIP((bcastInt - 1) >>> 0);
    const h = 32 - prefix;
    const hosts = Math.pow(2, h) - 2;

    // Class & Private/Special check
    let cls = 'Lớp A';
    if (p[0] === 127) cls = 'Loopback (127.0.0.0/8)';
    else if (p[0] >= 128 && p[0] <= 191) cls = 'Lớp B';
    else if (p[0] >= 192 && p[0] <= 223) cls = 'Lớp C';
    else if (p[0] >= 224 && p[0] <= 239) cls = 'Lớp D (Multicast)';
    else if (p[0] >= 240) cls = 'Lớp E (Nghiên cứu)';

    let scope = 'IP Public';
    if (p[0] === 10 || (p[0] === 172 && p[1] >= 16 && p[1] <= 31) || (p[0] === 192 && p[1] === 168)) scope = 'IP Private (RFC 1918)';
    else if (p[0] === 100 && p[1] >= 64 && p[1] <= 127) scope = 'CGNAT (ISP NAT 2 lớp)';
    else if (p[0] === 169 && p[1] === 254) scope = 'APIPA (mất DHCP)';
    else if (p[0] === 127) scope = 'Loopback';

    let casioTip = '';
    if (prefix >= 24) {
      const step = Math.pow(2, 32 - prefix);
      const m4 = 256 - step;
      casioTip = `\n🖩 **Bấm Casio fx-580VN X:** Vào \`MENU → 3\` (Base-N, \`Dec\`) bấm \`${p[3]} and ${m4} = ${netInt & 255}\` | Bước nhảy cụm 4 = \`${step}\`!`;
    } else if (prefix >= 17) {
      const step3 = Math.pow(2, 24 - prefix);
      const m3 = 256 - step3;
      casioTip = `\n🖩 **Bấm Casio (cụm 3):** Bước nhảy cụm 3 = \`2^(24−${prefix}) = ${step3}\` | \`${p[2]} and ${m3} = ${(netInt >>> 8) & 255}\`!`;
    }

    return [
      `🧮 **Giải chi tiết \`${ipStr}/${prefix}\`:**`,
      `• **Phân loại:** ${cls} • **${scope}**`,
      `• **Subnet Mask:** \`${maskStr}\` (còn \`${h}\` bit Host)`,
      `• **Network ID:** \`${netStr}/${prefix}\``,
      `• **Broadcast:** \`${bcastStr}\``,
      `• **Dải Host hợp lệ:** \`${firstHost}\` → \`${lastHost}\` (**${hosts.toLocaleString('vi-VN')}** host dùng được)` + casioTip
    ].join('\n');
  }

  function solveVLSM(rawText) {
    const baseMatch = rawText.match(/(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})\/(\d{1,2})/);
    const baseIp = baseMatch ? baseMatch[1] : '192.168.1.0';
    const basePrefix = baseMatch ? parseInt(baseMatch[2], 10) : 24;
    const cleaned = baseMatch ? rawText.replace(baseMatch[0], '') : rawText;
    const nums = (cleaned.match(/\d+/g) || []).map(Number).filter((n) => n > 0 && n <= 16000);
    if (nums.length < 2) return null;

    const sorted = nums.slice().sort((a, b) => b - a);
    const p = baseIp.split('.').map(Number);
    let curInt = ((((p[0] << 24) >>> 0) + (p[1] << 16) + (p[2] << 8) + p[3]) >>> 0);
    const totalAvail = Math.pow(2, 32 - basePrefix);
    const toIP = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');

    let used = 0;
    const lines = [`📐 **Chia VLSM từ \`${baseIp}/${basePrefix}\` (đã xếp Lớn → Nhỏ: ${sorted.join(', ')}):**`];
    sorted.forEach((need, idx) => {
      let h = 2;
      while (Math.pow(2, h) - 2 < need) h++;
      const block = Math.pow(2, h);
      const pre = 32 - h;
      const net = curInt;
      const bc = (curInt + block - 1) >>> 0;
      lines.push(
        `${idx + 1}. **Cần ${need} host** → khối \`${block}\` (\`/${pre}\`, tối đa ${block - 2}h): **\`${toIP(net)}/${pre}\`** (Host \`${toIP(net + 1)}\`–\`${toIP(bc - 1)}\`, Bcast \`${toIP(bc)}\`)`
      );
      curInt = (curInt + block) >>> 0;
      used += block;
    });
    if (used > totalAvail) {
      lines.push(`⚠️ **Cảnh báo:** Tổng khối cần (${used}) vượt quá kích thước mạng gốc (${totalAvail})!`);
    } else {
      lines.push(`✅ Tổng đã dùng: **${used}/${totalAvail}** địa chỉ (còn dư ${totalAvail - used} địa chỉ).`);
    }
    return lines.join('\n');
  }

  function solveEUI64(macRaw) {
    const clean = macRaw.toUpperCase().replace(/[:\-\.]/g, '');
    if (!/^[0-9A-F]{12}$/.test(clean)) return null;
    const b0 = parseInt(clean.slice(0, 2), 16);
    const flipped = (b0 ^ 2).toString(16).toUpperCase().padStart(2, '0');
    const eui = `${flipped}${clean.slice(2, 4)}:${clean.slice(4, 6)}FF:FE${clean.slice(6, 8)}:${clean.slice(8, 12)}`;
    return [
      `⚡ **Tính EUI-64 từ MAC \`${macRaw.toUpperCase()}\`:**`,
      `1. Chặt đôi & chèn \`FFFE\` vào giữa → \`${clean.slice(0,4)}:${clean.slice(4,6)}FF:FE${clean.slice(6,8)}:${clean.slice(8,12)}\``,
      `2. Đảo bit thứ 7 byte đầu (Casio \`Hex\`: \`${clean.slice(0,2)} xor 2 = ${flipped}\`)`,
      `✅ **Kết quả Interface ID:** \`${eui}\``
    ].join('\n');
  }

  function solveIPv6Shorten(addr) {
    if (!addr.includes(':') || addr.split(':').length < 3) return null;
    // Expand first
    let groups = [];
    if (addr.includes('::')) {
      const [left, right] = addr.split('::');
      const l = left ? left.split(':') : [];
      const r = right ? right.split(':') : [];
      const missing = 8 - l.length - r.length;
      if (missing < 0) return null;
      groups = [...l, ...Array(missing).fill('0000'), ...r];
    } else {
      groups = addr.split(':');
    }
    if (groups.length !== 8 || groups.some((g) => !/^[0-9a-fA-F]{1,4}$/.test(g))) return null;
    const full = groups.map((g) => g.toUpperCase().padStart(4, '0')).join(':');
    const trimmed = groups.map((g) => g.toUpperCase().replace(/^0+/, '') || '0');
    // Longest zero run
    let bestStart = -1, bestLen = 0, curStart = -1, curLen = 0;
    trimmed.forEach((g, i) => {
      if (g === '0') {
        if (curStart === -1) curStart = i;
        curLen++;
        if (curLen > bestLen) { bestLen = curLen; bestStart = curStart; }
      } else { curStart = -1; curLen = 0; }
    });
    let short = trimmed.join(':');
    if (bestLen >= 2) {
      const before = trimmed.slice(0, bestStart).join(':');
      const after = trimmed.slice(bestStart + bestLen).join(':');
      short = `${before}::${after}`;
    }
    return [
      `✂️ **Xử lý địa chỉ IPv6:**`,
      `• **Dạng đầy đủ (8 nhóm):** \`${full}\``,
      `• **Rút gọn chuẩn nhất:** \`${short}\``,
      `💡 *Nhớ 2 luật: chỉ bỏ số 0 ĐẦU nhóm (cấm bỏ 0 cuối), và dùng \`::\` đúng 1 lần cho cụm 0 dài nhất!*`
    ].join('\n');
  }

  function casioGuideText() {
    return [
      `🖩 **BÍ KÍP BẤM CASIO fx-580VN X (và 570VN PLUS) CHO CHƯƠNG 2:**`,
      `1. **Vào chế độ BASE-N:** \`MENU → 3\` (580) | \`MODE → 4\` (570).`,
      `2. **Đổi DEC ↔ BIN ↔ HEX:** Bấm thẳng \`x²\` (DEC), \`x^□\` (HEX), \`log\` (BIN) — **KHÔNG cần SHIFT**! Gõ số (tách 8 bit thành 2 cụm 4 bit) → bấm \`=\` → bấm phím hệ muốn đổi.`,
      `3. **Tìm Network ID (\`IP and Mask\`):** Để hệ \`DEC\`, gõ octet IP → \`OPTN → ▼ → and\` (570: \`SHIFT → 3 → and\`) → gõ Mask → \`=\`!`,
      `4. **Tính EUI-64 trong 2 giây (\`HEX xor 2\`):** Bấm \`x^□\` sang \`Hex\`, gõ 2 ký tự đầu MAC → \`OPTN → ▼ → xor\` → \`2\` → \`=\`! (VD: \`5C xor 2 = 5E\`, \`AA xor 2 = A8\`).`
    ].join('\n');
  }

  // ---------- KNOWLEDGE BASE SEARCH ----------
  function searchKnowledge(query) {
    const kb = window.MMT_KNOWLEDGE || [];
    if (!kb.length) return null;
    const qNorm = stripVN(query);
    const tokens = qNorm.split(/[^a-z0-9/]+/).filter((t) => t.length >= 2);
    if (!tokens.length) return null;

    const scored = kb.map((chunk) => {
      const titleN = stripVN(chunk.title || '');
      const kwN = stripVN((chunk.keywords || []).join(' '));
      const bodyN = stripVN(chunk.content || '');
      let score = 0;
      if (qNorm.length >= 4 && (titleN.includes(qNorm) || kwN.includes(qNorm))) score += 12;
      tokens.forEach((tok) => {
        if (titleN.includes(tok)) score += 6;
        if (kwN.includes(tok)) score += 5;
        if (bodyN.includes(tok)) score += 2;
      });
      return { chunk, score };
    }).filter((x) => x.score >= 5).sort((a, b) => b.score - a.score);

    if (!scored.length) return null;
    const top = scored.slice(0, 2);
    return top.map((x) => {
      const body = (x.chunk.content || '').trim();
      const shortBody = body.length > 720 ? body.slice(0, 720).trim() + '...' : body;
      return `📘 **${x.chunk.chapterTitle || ''} — ${x.chunk.title}**\n${shortBody}`;
    }).join('\n\n');
  }

  function explainCurrentQuestion(ctx) {
    if (!ctx || !ctx.question) {
      return 'Hiện tại bạn chưa mở câu hỏi nào! Hãy bắt đầu làm một bài kiểm tra hoặc gõ thẳng câu hỏi lý thuyết / IP / MAC vào đây để mình giải đáp ngay nhé.';
    }
    const q = ctx.question;
    const expl = ctx.explanation || {};
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    const correctLabels = (q.options || [])
      .map((o, i) => (q.correctKeys.includes(o.key) ? `${letters[i]}. ${o.text}` : null))
      .filter(Boolean)
      .join(' | ');

    if (!ctx.answered) {
      return [
        `💡 **Gợi ý cho câu bạn đang làm (${q.topic}):**`,
        q.hint || 'Hãy gạch chân từ khóa chính trong đề và loại trừ 2 đáp án sai rõ ràng.',
        `\n*(Nếu bạn vẫn muốn xem phân tích chi tiết toàn bộ câu này, hãy chọn thử 1 đáp án trước rồi bấm lại nút Hỏi Chatbot nhé!)*`
      ].join('\n');
    }

    const lines = [
      `📖 **Phân tích mở rộng câu hiện tại (${q.topic}):**`,
      `✅ **Đáp án chuẩn:** ${correctLabels}`
    ];
    if (expl.summary) lines.push(`• **Cốt lõi:** ${expl.summary}`);
    if (expl.detail) lines.push(`• **Giải thích sâu:** ${expl.detail}`);
    if (expl.wrongAnalysis) lines.push(`• **Bẫy cần tránh:** ${expl.wrongAnalysis}`);
    if (expl.tip) lines.push(`💡 **Mẹo ghi nhớ:** ${expl.tip}`);
    const kbHit = searchKnowledge(`${q.topic} ${q.prompt}`);
    if (kbHit) lines.push(`\n📚 **Kiến thức giáo trình liên quan:**\n${kbHit.slice(0, 520)}${kbHit.length > 520 ? '...' : ''}`);
    return lines.join('\n');
  }

  async function askGemini(apiKey, userMsg, ctx) {
    const kbRef = searchKnowledge(userMsg) || '';
    const qCtx = ctx && ctx.question
      ? `Câu hỏi người dùng đang xem: "${ctx.question.prompt}" | Chủ đề: ${ctx.question.topic} | Đã trả lời: ${ctx.answered ? 'Rồi' : 'Chưa'}.`
      : 'Người dùng đang ở màn hình ngoài.';
    const sysPrompt = `Bạn là gia sư môn Mạng máy tính căn bản (NEES330380, HCM-UTE). Trả lời 100% bằng tiếng Việt, ngắn gọn, dễ hiểu, có ví dụ đời thường hoặc hướng dẫn Casio fx-580VN X nếu là bài IP. Nếu người dùng chưa trả lời câu hiện tại và chỉ xin gợi ý, đừng lộ đáp án ngay.\nNgữ cảnh: ${qCtx}\nTài liệu giáo trình tham khảo:\n${kbRef}`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: `${sysPrompt}\n\nCâu hỏi của sinh viên: ${userMsg}` }] }]
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const out = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!out) throw new Error('Empty AI response');
    return out.trim();
  }

  function offlineAnswer(userMsg, ctx) {
    const raw = userMsg.trim();
    const norm = stripVN(raw);

    if (raw === '__CURRENT__' || /cau nay|cau dang lam|giai thich cau/.test(norm)) {
      return explainCurrentQuestion(ctx);
    }
    if (/casio|580|570|bam may/.test(norm)) {
      return casioGuideText();
    }
    if (/vlsm/.test(norm) && /\d+/.test(norm)) {
      const v = solveVLSM(raw);
      if (v) return v;
    }
    const macMatch = raw.match(/\b([0-9a-fA-F]{2}[:-]){5}[0-9a-fA-F]{2}\b/);
    if (macMatch) {
      const e = solveEUI64(macMatch[0]);
      if (e) return e;
    }
    const cidrMatch = raw.match(/\b(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})\/(\d{1,2})\b/);
    if (cidrMatch) {
      const s = solveIPv4CIDR(cidrMatch[1], parseInt(cidrMatch[2], 10));
      if (s) return s;
    }
    const v6Match = raw.match(/\b[0-9a-fA-F:]{6,39}\b/);
    if (v6Match && v6Match[0].includes(':') && v6Match[0].split(':').length >= 3) {
      const v6 = solveIPv6Shorten(v6Match[0]);
      if (v6) return v6;
    }
    const binMatch = raw.match(/\b[01]{8}\b/);
    if (binMatch) {
      const val = parseInt(binMatch[0], 2);
      const weights = [128, 64, 32, 16, 8, 4, 2, 1].filter((_, i) => binMatch[0][i] === '1');
      return `🔢 **Đổi nhị phân \`${binMatch[0]}\` → Thập phân:**\n• Cộng trọng số bit 1: \`${weights.join(' + ') || '0'}\` = **\`${val}\`**\n• 🖩 Casio 580: \`MENU → 3\` → \`log\` (BIN) → gõ \`${binMatch[0]}\` → \`=\` → \`x²\` (DEC) = **${val}**!`;
    }
    if (/(nhi phan|binary|doi co so)/.test(norm)) {
      const numM = raw.match(/\b(\d{1,3})\b/);
      if (numM && Number(numM[1]) <= 255) {
        const n = Number(numM[1]);
        const b = n.toString(2).padStart(8, '0');
        return `🔢 **Đổi thập phân \`${n}\` → Nhị phân 8 bit:** \`${b.slice(0, 4)} ${b.slice(4)}\` (**\`${b}\`**)\n🖩 Casio: \`DEC\` → \`${n}\` → \`=\` → \`BIN\` (đọc 8 số cuối bên phải)!`;
      }
    }

    const kbAns = searchKnowledge(raw);
    if (kbAns) return kbAns;

    return [
      `Mình chưa tìm thấy từ khóa chính xác cho *"${raw}"* trong kho Offline. Bạn thử một trong các cách sau nhé:`,
      `• Gõ từ khóa cụ thể: \`CSMA/CD\`, \`OSPF\`, \`Longest Prefix Match\`, \`VLAN\`, \`STP\`, \`DORA\`, \`DNS\`, \`Active FTP\`, \`FSMO\`, \`AGDLP\`, \`GPO LSDOU\`, \`IDS IPS\`...`,
      `• Gõ thẳng bài toán IP: \`192.168.10.75/27\`, \`vlsm 100 50 25 2\`, MAC \`5C:26:0A:11:22:33\`, hoặc số nhị phân \`11001010\`.`,
      `• Hoặc bấm nút **⚙️ AI Key** ở góc trên khung chat để gắn Gemini API Key miễn phí hỏi mở rộng mọi thứ không giới hạn!`
    ].join('\n');
  }

  // ---------- UI CONTROLLER ----------
  window.MMTChatbot = {
    getContext: () => null,
    init(getContextFn) {
      this.getContext = getContextFn;
      const msgBox = document.getElementById('chatMessages');
      const form = document.getElementById('chatForm');
      const input = document.getElementById('chatInput');
      const apiDrawer = document.getElementById('apiDrawer');
      const apiKeyInput = document.getElementById('apiKeyInput');
      const modeLabel = document.getElementById('chatModeLabel');

      const updateModeLabel = () => {
        const key = localStorage.getItem(GEMINI_STORAGE_KEY) || '';
        if (key) {
          modeLabel.textContent = '● Đang bật AI Gemini 2.5 Flash (Hỏi mở rộng không giới hạn)';
          apiKeyInput.value = key;
        } else {
          modeLabel.textContent = '● Sẵn sàng Offline (Tra cứu 6 chương + Giải Subnet/VLSM/EUI-64)';
        }
      };

      const appendMsg = (text, who) => {
        const div = document.createElement('div');
        div.className = `msg ${who === 'user' ? 'msg-user' : 'msg-bot'}`;
        div.innerHTML = who === 'user' ? escapeHTML(text) : formatBotText(text);
        msgBox.appendChild(div);
        msgBox.scrollTop = msgBox.scrollHeight;
        return div;
      };

      const sendMessage = async (text, displayAs) => {
        const trimmed = (text || '').trim();
        if (!trimmed) return;
        appendMsg(displayAs || trimmed, 'user');
        const ctx = this.getContext ? this.getContext() : null;
        const apiKey = localStorage.getItem(GEMINI_STORAGE_KEY) || '';

        // Always run deterministic offline math solvers first!
        const isDirectTool = trimmed === '__CURRENT__'
          || /\b\d{1,3}(\.\d{1,3}){3}\/\d{1,2}\b/.test(trimmed)
          || /\b([0-9a-fA-F]{2}[:-]){5}[0-9a-fA-F]{2}\b/.test(trimmed)
          || /^vlsm\b/i.test(trimmed);

        if (apiKey && !isDirectTool) {
          const thinking = appendMsg('⏳ Đang phân tích bằng AI Gemini...', 'bot');
          try {
            const reply = await askGemini(apiKey, trimmed, ctx);
            thinking.innerHTML = formatBotText(reply);
            msgBox.scrollTop = msgBox.scrollHeight;
            return;
          } catch (err) {
            thinking.innerHTML = formatBotText(`⚠️ Không gọi được Gemini (${err.message}), chuyển sang bộ não Offline:\n\n` + offlineAnswer(trimmed, ctx));
            msgBox.scrollTop = msgBox.scrollHeight;
            return;
          }
        }

        const reply = offlineAnswer(trimmed, ctx);
        appendMsg(reply, 'bot');
      };

      this.askAboutCurrent = () => {
        document.getElementById('workspace').classList.remove('chat-collapsed');
        sendMessage('__CURRENT__', '🤖 Giải thích sâu & mở rộng câu mình đang làm');
      };

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = input.value;
        input.value = '';
        sendMessage(val);
      });

      document.querySelectorAll('.chip').forEach((c) => {
        c.addEventListener('click', () => {
          const q = c.dataset.ask;
          sendMessage(q, q === '__CURRENT__' ? '❓ Giải thích câu đang làm' : c.textContent);
        });
      });

      document.getElementById('apiToggleBtn').addEventListener('click', () => {
        apiDrawer.classList.toggle('hidden');
      });

      document.getElementById('saveApiBtn').addEventListener('click', () => {
        const val = apiKeyInput.value.trim();
        if (val) localStorage.setItem(GEMINI_STORAGE_KEY, val);
        else localStorage.removeItem(GEMINI_STORAGE_KEY);
        updateModeLabel();
        apiDrawer.classList.add('hidden');
        appendMsg(val ? '✅ Đã lưu Gemini API Key! Bây giờ bạn có thể hỏi mọi câu hỏi mở rộng bằng AI.' : 'ℹ️ Đã xóa API Key — chuyển về chế độ Offline 6 chương.', 'bot');
      });

      document.getElementById('clearChatBtn').addEventListener('click', () => {
        msgBox.innerHTML = '';
        greet();
      });

      const greet = () => {
        appendMsg(
          '👋 Chào bạn! Mình là **Gia sư Chatbot MMT**.\n• Hỏi bất kỳ khái niệm nào của **6 chương** (vd: *OSPF Cost*, *STP 5 trạng thái*, *GPO LSDOU*, *Active vs Passive FTP*).\n• Gõ thẳng **IP/CIDR** (`192.168.10.75/27`), **VLSM** (`vlsm 100 50 25 2`), **MAC** (`5C:26:0A:11:22:33`) hoặc **nhị phân** (`11001010`) để mình giải từng bước kèm mẹo **Casio 580VN X**!',
          'bot'
        );
      };

      updateModeLabel();
      greet();
    }
  };
})();
