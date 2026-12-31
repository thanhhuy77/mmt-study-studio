// 120 curated 100%-Vietnamese New-Syllabus questions (20 per chapter)
window.MMT_CURATED = [
  {
    "id": "NEW-101",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Mô hình OSI & PDU",
    "prompt": "Trong quá trình đóng gói dữ liệu (Encapsulation) ở phía gửi, thứ tự đơn vị dữ liệu (PDU) từ Tầng 4 (Transport) xuống Tầng 1 (Physical) của mô hình OSI là:",
    "options": [
      {
        "key": "a",
        "text": "Segment/Datagram → Packet → Frame → Bits"
      },
      {
        "key": "b",
        "text": "Packet → Segment/Datagram → Frame → Bits"
      },
      {
        "key": "c",
        "text": "Frame → Packet → Segment/Datagram → Bits"
      },
      {
        "key": "d",
        "text": "Bits → Frame → Packet → Segment/Datagram"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ từ trên xuống: Tầng 4 phân đoạn (Segment) → Tầng 3 gói tin (Packet) → Tầng 2 khung (Frame) → Tầng 1 tín hiệu bit.",
    "explanation": {
      "summary": "Thứ tự đóng gói từ trên xuống: Data (L7–5) → Segment/Datagram (L4) → Packet (L3) → Frame (L2) → Bits (L1).",
      "detail": "Ở phía gửi, dữ liệu đi từ tầng ứng dụng xuống tầng vật lý và được bọc thêm header qua từng tầng. Phía nhận (Decapsulation) thực hiện ngược lại từ Bits lên Data.",
      "wrongAnalysis": "Không đảo ngược Packet lên trước Segment (Packet thuộc Layer 3, Segment/Datagram thuộc Layer 4).",
      "tip": "Câu thần chú từ trên xuống: D – S – P – F – B (Data – Segment – Packet – Frame – Bits)."
    }
  },
  {
    "id": "NEW-102",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "OSI vs TCP/IP",
    "prompt": "Ba tầng trên cùng của mô hình OSI (Application, Presentation, Session) được gộp thành tầng nào trong mô hình TCP/IP 4 tầng?",
    "options": [
      {
        "key": "a",
        "text": "Tầng Ứng dụng (Application)"
      },
      {
        "key": "b",
        "text": "Tầng Giao vận (Transport)"
      },
      {
        "key": "c",
        "text": "Tầng Internet"
      },
      {
        "key": "d",
        "text": "Tầng Truy nhập mạng (Network Access)"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mô hình TCP/IP 4 tầng gộp 3 tầng trên của OSI thành 1 tầng duy nhất trên cùng, và gộp 2 tầng dưới thành Network Access.",
    "explanation": {
      "summary": "L7 (Application) + L6 (Presentation) + L5 (Session) của OSI gộp thành tầng Application của TCP/IP.",
      "detail": "Ánh xạ chuẩn OSI ↔ TCP/IP: L7–L5 ↔ Application | L4 ↔ Transport | L3 ↔ Internet | L2–L1 ↔ Network Access.",
      "wrongAnalysis": "Tầng Internet chỉ tương đương L3 (Network); Network Access tương đương L2 + L1.",
      "tip": "Nhớ 4 tầng TCP/IP từ trên xuống: Application – Transport – Internet – Network Access."
    }
  },
  {
    "id": "NEW-103",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Chức năng 7 tầng OSI",
    "prompt": "Chức năng mã hóa, nén dữ liệu và chuyển đổi định dạng ký tự thuộc tầng nào trong mô hình OSI?",
    "options": [
      {
        "key": "a",
        "text": "Tầng Trình diễn (Presentation — L6)"
      },
      {
        "key": "b",
        "text": "Tầng Phiên (Session — L5)"
      },
      {
        "key": "c",
        "text": "Tầng Mạng (Network — L3)"
      },
      {
        "key": "d",
        "text": "Tầng Liên kết dữ liệu (Data Link — L2)"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Tầng nằm ngay dưới Application (tầng 6) lo phần 'biểu diễn' dữ liệu (mã hóa, nén, định dạng).",
    "explanation": {
      "summary": "Tầng 6 (Presentation) đảm nhận mã hóa (encryption), nén (compression) và chuyển đổi định dạng dữ liệu.",
      "detail": "Tầng Session (L5) quản lý thiết lập/duy trì/đóng phiên; Presentation (L6) lo hình thức dữ liệu; Application (L7) cung cấp giao diện dịch vụ cho người dùng.",
      "wrongAnalysis": "Hay nhầm mã hóa ở L6 với tạo phiên ở L5 hoặc dịch vụ ở L7.",
      "tip": "Thấy 'mã hóa, nén, dịch định dạng' → chọn ngay Presentation (L6)."
    }
  },
  {
    "id": "NEW-104",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Thiết bị mạng theo tầng",
    "prompt": "Ghép ĐÚNG bộ 3 thiết bị mạng phổ biến với tầng hoạt động tương ứng trong mô hình OSI:",
    "options": [
      {
        "key": "a",
        "text": "Hub/Repeater: Tầng 1 | Switch/Bridge/AP: Tầng 2 | Router: Tầng 3"
      },
      {
        "key": "b",
        "text": "Hub: Tầng 2 | Switch: Tầng 3 | Router: Tầng 4"
      },
      {
        "key": "c",
        "text": "Repeater: Tầng 2 | Bridge: Tầng 1 | Switch: Tầng 3"
      },
      {
        "key": "d",
        "text": "Switch: Tầng 1 | AP: Tầng 3 | Router: Tầng 2"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Tầng 1 chỉ khuếch đại tín hiệu điện; Tầng 2 đọc địa chỉ MAC; Tầng 3 đọc địa chỉ IP để định tuyến.",
    "explanation": {
      "summary": "L1 (Physical): Hub, Repeater | L2 (Data Link): Switch, Bridge, NIC, AP | L3 (Network): Router.",
      "detail": "Hub không hiểu MAC hay IP nên chỉ lặp tín hiệu vật lý; Switch học bảng MAC (CAM); Router dùng bảng định tuyến IP.",
      "wrongAnalysis": "Lưu ý: Switch L2 và AP thông thường hoạt động ở tầng 2, không định tuyến IP như Router.",
      "tip": "L1 = dây & Hub | L2 = MAC & Switch | L3 = IP & Router."
    }
  },
  {
    "id": "NEW-105",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Switch vs Router",
    "prompt": "Khi nhận được gói tin mà địa chỉ đích CHƯA có trong bảng tra cứu của mình, Switch L2 và Router L3 xử lý khác nhau thế nào?",
    "options": [
      {
        "key": "a",
        "text": "Switch Flood (phát ra mọi cổng trừ cổng vào); Router hủy gói (Drop) và gửi ICMP Destination Unreachable"
      },
      {
        "key": "b",
        "text": "Cả Switch và Router đều Flood ra mọi cổng trừ cổng vào"
      },
      {
        "key": "c",
        "text": "Switch hủy gói ngay; Router phát Broadcast sang mọi cổng khác"
      },
      {
        "key": "d",
        "text": "Switch gửi tín hiệu Jamming; Router gửi ARP Request ra Internet"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Một thiết bị thì 'hét ra mọi cổng trừ cổng vào', thiết bị kia thì 'vứt gói tin và gửi báo lỗi ICMP'.",
    "explanation": {
      "summary": "Switch không biết MAC đích → Flood (trừ cổng nguồn); Router không có đường đi → Drop gói tin.",
      "detail": "Switch xử lý Unknown Unicast và Broadcast giống nhau bằng cách phát bản sao ra tất cả cổng còn lại. Router không bao giờ tự đoán đường nếu bảng định tuyến không khớp (kể cả Default Route).",
      "wrongAnalysis": "Rất hay nhầm rằng Router cũng Flood khi không thấy tuyến đích — sai hoàn toàn!",
      "tip": "Switch không biết → Hét (Flood) | Router không biết → Vứt (Drop)."
    }
  },
  {
    "id": "NEW-106",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Đếm Collision & Broadcast Domain",
    "prompt": "Một Router có 2 cổng LAN. Cổng 1 nối vào 1 Switch (gắn 4 PC và 1 Hub có 5 PC). Cổng 2 nối vào 1 Switch (gắn 3 PC). Tổng số Broadcast Domain và Collision Domain là:",
    "options": [
      {
        "key": "a",
        "text": "2 Broadcast Domain | 10 Collision Domain"
      },
      {
        "key": "b",
        "text": "1 Broadcast Domain | 14 Collision Domain"
      },
      {
        "key": "c",
        "text": "2 Broadcast Domain | 14 Collision Domain"
      },
      {
        "key": "d",
        "text": "2 Broadcast Domain | 8 Collision Domain"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Router có mấy cổng LAN thì có bấy nhiêu Broadcast Domain. Với Collision Domain: cả cụm Hub 5 PC chỉ tính ĐÚNG 1 miền, và nhớ tính cả 2 dây Switch–Router!",
    "explanation": {
      "summary": "2 cổng LAN Router → 2 Broadcast Domain; Collision Domain = (4 PC + 1 cụm Hub + 1 dây R–SW1) + (3 PC + 1 dây R–SW2) = 6 + 4 = 10.",
      "detail": "Mỗi cổng đang dùng của Switch tạo 1 Collision Domain riêng. Riêng Hub là thiết bị tầng 1 nên gom toàn bộ 5 PC và dây nối từ Hub lên Switch vào chung ĐÚNG 1 Collision Domain.",
      "wrongAnalysis": "Lỗi sai phổ biến nhất: cộng từng PC cắm vào Hub (làm ra 14) hoặc quên đếm 2 dây nối giữa Switch và Router (làm ra 8).",
      "tip": "Hub gom tất cả thành 1 miền đụng độ; Switch tách theo từng dây; Router tách Broadcast Domain!"
    }
  },
  {
    "id": "NEW-107",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Broadcast Domain khi nối Switch",
    "prompt": "Một văn phòng đang có 1 Switch 24 cổng bị nghẽn do quá nhiều gói ARP Broadcast. Nối thêm 1 Switch L2 nữa vào Switch cũ (không chia VLAN, không thêm Router) có tách nhỏ được Broadcast Domain không?",
    "options": [
      {
        "key": "a",
        "text": "Không, cả 2 Switch nối nhau vẫn tạo thành 1 Broadcast Domain lớn duy nhất"
      },
      {
        "key": "b",
        "text": "Có, tách thành 2 Broadcast Domain độc lập"
      },
      {
        "key": "c",
        "text": "Có, vì Switch tự động chặn mọi gói ARP Request"
      },
      {
        "key": "d",
        "text": "Không những không tách mà còn gộp hết thành 1 Collision Domain"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Switch L2 mặc định có chặn gói Broadcast không? Chỉ thiết bị/kỹ thuật nào mới chặn được Broadcast?",
    "explanation": {
      "summary": "Switch L2 mặc định KHÔNG chặn Broadcast, nên nối thêm Switch chỉ làm miền Broadcast to hơn.",
      "detail": "Để chia nhỏ Broadcast Domain, bắt buộc phải dùng Router (tầng 3) hoặc chia VLAN trên Switch.",
      "wrongAnalysis": "Hay nhầm tác dụng của Switch: Switch tách Collision Domain (theo cổng), KHÔNG tách Broadcast Domain (nếu không chia VLAN).",
      "tip": "Switch tách Collision, GIỮ NGUYÊN Broadcast | Router tách CẢ HAI!"
    }
  },
  {
    "id": "NEW-108",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Cơ chế CSMA/CD",
    "prompt": "Trong cơ chế CSMA/CD trên Ethernet half-duplex, khi 2 máy tính phát hiện tín hiệu bị va chạm, chúng sẽ thực hiện hành động nào ngay lập tức?",
    "options": [
      {
        "key": "a",
        "text": "Ngừng gửi, phát tín hiệu Jamming báo toàn mạng biết có va chạm, rồi chờ thời gian ngẫu nhiên theo thuật toán Backoff"
      },
      {
        "key": "b",
        "text": "Gửi gói RTS/CTS để xin quyền truyền"
      },
      {
        "key": "c",
        "text": "Tăng gấp đôi điện áp để đè tín hiệu máy kia"
      },
      {
        "key": "d",
        "text": "Chuyển thẳng sang chế độ Full-duplex"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Sau khi phát hiện va chạm (CD), máy phải báo cho cả dây biết bằng 1 tín hiệu gây nhiễu rồi lùi lại chờ ngẫu nhiên.",
    "explanation": {
      "summary": "CSMA/CD: Nghe dây trống (CS) → cùng dùng chung (MA) → phát hiện đụng (CD) → phát Jamming → lùi chờ ngẫu nhiên Backoff.",
      "detail": "Tín hiệu Jamming giúp mọi máy khác trên cùng Collision Domain chắc chắn nhận biết va chạm và hủy khung lỗi; thuật toán Backoff giúp 2 máy không đụng lại ngay lập tức.",
      "wrongAnalysis": "RTS/CTS là cơ chế né va chạm của CSMA/CA trên Wi-Fi, không phải CSMA/CD.",
      "tip": "CSMA/CD = Đụng → Jamming → Backoff (tối đa 16 lần)."
    }
  },
  {
    "id": "NEW-109",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Thuật toán Backoff CSMA/CD",
    "prompt": "Một máy chạy CSMA/CD gặp va chạm lần thứ 3 liên tiếp. Máy sẽ chọn ngẫu nhiên số khe chờ k thuộc tập nào và sẽ hủy frame sau tối đa bao nhiêu lần thử thất bại?",
    "options": [
      {
        "key": "a",
        "text": "k ∈ {0, 1, 2, 3, 4, 5, 6, 7} và hủy frame sau tối đa 16 lần thử"
      },
      {
        "key": "b",
        "text": "k ∈ {0, 1, 2, 3} và hủy frame sau tối đa 8 lần thử"
      },
      {
        "key": "c",
        "text": "k ∈ {0, 1, 2} và thử lại vô hạn lần"
      },
      {
        "key": "d",
        "text": "k ∈ {1, 2, ..., 16} và chuyển sang dùng UDP"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Công thức tập khe chờ lần thứ n là [0, 2ⁿ − 1] (thay n = 3). Giới hạn thử tối đa của Ethernet là 16.",
    "explanation": {
      "summary": "Với lần va chạm thứ n = 3: 2³ − 1 = 7 → k ∈ {0..7}. Quá 16 lần thử liên tiếp đều đụng thì hủy frame.",
      "detail": "Thuật toán Binary Exponential Backoff giãn rộng phạm vi chờ gấp đôi sau mỗi lần đụng (tới n = 10 thì giữ nguyên tối đa 1023 khe) và dừng bỏ cuộc sau 16 lần thử.",
      "wrongAnalysis": "Hay quên trừ 1 trong công thức 2ⁿ − 1 hoặc nhầm k ∈ {0..n}.",
      "tip": "Lần n → [0, 2ⁿ − 1] | Tối đa 16 lần → Hủy!"
    }
  },
  {
    "id": "NEW-110",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "CSMA/CD vs CSMA/CA",
    "prompt": "Lý do vật lý gốc rễ khiến mạng Wi-Fi (802.11) KHÔNG THỂ dùng CSMA/CD mà phải dùng CSMA/CA là gì?",
    "options": [
      {
        "key": "a",
        "text": "Công suất sóng phát ra tại ăng-ten quá mạnh làm át tín hiệu thu nên không thể vừa phát vừa nghe để phát hiện va chạm"
      },
      {
        "key": "b",
        "text": "Wi-Fi chạy Full-duplex nên không bao giờ xảy ra va chạm"
      },
      {
        "key": "c",
        "text": "Wi-Fi không dùng địa chỉ MAC 48 bit"
      },
      {
        "key": "d",
        "text": "Access Point chỉ phục vụ được đúng 1 thiết bị tại một thời điểm"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nghĩ về đặc điểm vật lý của sóng vô tuyến tại ăng-ten: có thể vừa phát sóng cực mạnh vừa nghe xem có sóng khác đè vào không?",
    "explanation": {
      "summary": "Wi-Fi không thể vừa phát vừa nghe (công suất phát át hoàn toàn tín hiệu thu) → phải né trước bằng CSMA/CA.",
      "detail": "Ngoài ra Wi-Fi còn gặp bài toán nút ẩn (Hidden Node), nên dùng cơ chế tránh va chạm (CA: RTS/CTS, IFS, ACK) thay vì phát hiện va chạm (CD).",
      "wrongAnalysis": "Wi-Fi là môi trường bán song công (half-duplex) dùng chung sóng, không phải Full-duplex.",
      "tip": "Có dây Half-duplex = CD (phát hiện) | Wi-Fi = CA (né trước) | Switch Full-duplex = không va chạm."
    }
  },
  {
    "id": "NEW-111",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Access Point (BSS vs ESS)",
    "prompt": "Doanh nghiệp lắp 4 Access Point ở 4 tầng, nối dây về chung 1 Switch và đặt cùng 1 tên Wi-Fi (SSID) để nhân viên di chuyển giữa các tầng không bị ngắt kết nối. Mô hình này gọi là gì và AP có chặn Broadcast không?",
    "options": [
      {
        "key": "a",
        "text": "ESS (Extended Service Set) — AP KHÔNG chặn gói Broadcast"
      },
      {
        "key": "b",
        "text": "BSS (Basic Service Set) — AP chặn mọi gói Broadcast"
      },
      {
        "key": "c",
        "text": "ESS — AP chặn gói Broadcast giữa các tầng"
      },
      {
        "key": "d",
        "text": "Ad hoc — Switch chặn gói Broadcast"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "1 AP đơn lẻ = BSS; nhiều AP nối Switch chung 1 SSID = ESS. AP hoạt động như cầu nối tầng 2.",
    "explanation": {
      "summary": "Nhiều AP nối chung hạ tầng Switch và dùng chung 1 SSID tạo thành ESS; AP là thiết bị tầng 2 nên KHÔNG chặn Broadcast.",
      "detail": "Gói ARP Broadcast từ laptop nối AP1 sẽ đi qua AP1 → Switch → lan sang cả máy cắm dây lẫn máy Wi-Fi ở AP2, AP3, AP4 và chỉ dừng lại tại Router.",
      "wrongAnalysis": "Hay nhầm BSS (1 AP) với ESS (nhiều AP chung SSID), hoặc tưởng AP có chức năng lọc Broadcast như Router.",
      "tip": "1 AP = BSS | Nhiều AP chung SSID = ESS | AP KHÔNG chặn Broadcast."
    }
  },
  {
    "id": "NEW-112",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Băng tần Wi-Fi",
    "prompt": "Trong văn phòng đông thiết bị có nhiều lò vi sóng và Bluetooth, băng tần Wi-Fi nào ít bị nhiễu và cho tốc độ cao hơn nhưng xuyên tường kém hơn 2.4 GHz?",
    "options": [
      {
        "key": "a",
        "text": "5 GHz (và 6 GHz)"
      },
      {
        "key": "b",
        "text": "900 MHz"
      },
      {
        "key": "c",
        "text": "2.4 GHz"
      },
      {
        "key": "d",
        "text": "100 MHz"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Tần số càng cao thì băng thông càng rộng, ít nhiễu hơn nhưng bước sóng ngắn nên xuyên tường kém hơn.",
    "explanation": {
      "summary": "Băng tần 5 GHz (và 6 GHz trên Wi-Fi 6E/7) nhiều kênh không chồng lấn, ít nhiễu, tốc độ cao hơn 2.4 GHz nhưng tầm phủ/xuyên tường ngắn hơn.",
      "detail": "2.4 GHz xuyên tường tốt và phủ xa hơn nhưng chỉ có 3 kênh không chồng lấn (1, 6, 11) và trùng tần số với Bluetooth, lò vi sóng.",
      "wrongAnalysis": "2.4 GHz dễ bị nhiễu nhất trong môi trường văn phòng đông đúc.",
      "tip": "2.4 GHz = xa nhưng nhiễu | 5 GHz / 6 GHz = nhanh, sạch nhiễu nhưng gần."
    }
  },
  {
    "id": "NEW-113",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Cáp đồng UTP (Cat5e/6/6a)",
    "prompt": "Trong 4 phương án đi cáp mạng sau, phương án NÀO SAI chuẩn kỹ thuật (không đạt tốc độ/cự ly chuẩn)?",
    "options": [
      {
        "key": "a",
        "text": "Kéo cáp UTP Cat6 dài 85 m chạy tốc độ 10 Gbps"
      },
      {
        "key": "b",
        "text": "Kéo cáp UTP Cat5e dài 90 m chạy tốc độ 1 Gbps"
      },
      {
        "key": "c",
        "text": "Kéo cáp UTP Cat6a dài 95 m chạy tốc độ 10 Gbps"
      },
      {
        "key": "d",
        "text": "Kéo cáp quang Single Mode vỏ vàng dài 15 km nối 2 chi nhánh"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra kỹ giới hạn khoảng cách tối đa khi chạy tốc độ 10 Gbps của cáp Cat6 so với Cat6a!",
    "explanation": {
      "summary": "Cat6 chỉ hỗ trợ tốc độ 10 Gbps tối đa ở cự ly 55 m! Kéo 85 m chạy 10 Gbps bắt buộc phải dùng Cat6a (đủ 100 m).",
      "detail": "Bảng cáp đồng RJ-45 (giới hạn chung 100 m): Cat5e (1 Gbps / 100m) | Cat6 (1 Gbps / 100m; 10 Gbps chỉ 55m) | Cat6a (10 Gbps / 100m, 500 MHz).",
      "wrongAnalysis": "Bẫy siêu kinh điển: thấy 85 m < 100 m nên tưởng Cat6 chạy được 10 Gbps.",
      "tip": "Cat6 = 10G chỉ 55 m | Cat6a = 10G đủ 100 m!"
    }
  },
  {
    "id": "NEW-114",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Cáp quang SMF vs MMF",
    "prompt": "Kỹ sư cần nối 2 tòa nhà cách nhau 150 m đi ngang khu vực trạm biến áp cao thế (nhiễu điện từ EMI rất mạnh). Giải pháp tối ưu nhất (miễn nhiễm EMI, vượt 100 m, hợp lý chi phí) là:",
    "options": [
      {
        "key": "a",
        "text": "Cáp quang Multi Mode (MMF)"
      },
      {
        "key": "b",
        "text": "Cáp đồng UTP Cat6a"
      },
      {
        "key": "c",
        "text": "Cáp đồng STP Cat5e"
      },
      {
        "key": "d",
        "text": "Cáp đồng trục truyền hình"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "150 m đã vượt giới hạn 100 m của cáp đồng và lại có nhiễu EMI mạnh → phải dùng cáp quang! Cự ly vài trăm mét chọn loại nào tiết kiệm hơn Single Mode?",
    "explanation": {
      "summary": "Cáp quang truyền ánh sáng nên miễn nhiễm EMI 100% và vượt xa 100 m; cự ly vài trăm mét dùng Multi Mode (LED) tối ưu chi phí.",
      "detail": "Single Mode (lõi ~9 µm, Laser, vỏ vàng) dành cho cự ly rất xa (nhiều km); Multi Mode (lõi 50/62,5 µm, LED) tối ưu cho nội bộ tòa nhà/campus vài trăm mét.",
      "wrongAnalysis": "Cáp đồng UTP/STP đều bị giới hạn 100 m và không miễn nhiễm EMI tuyệt đối như cáp quang.",
      "tip": "Vượt 100 m hoặc nhiễu EMI mạnh → Cáp quang! Vài trăm m = MMF | Hàng chục km = SMF."
    }
  },
  {
    "id": "NEW-115",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Bấm cáp thẳng / chéo",
    "prompt": "Theo quy tắc bấm cáp RJ-45 truyền thống (không tính Auto-MDIX), để nối trực tiếp PC–Switch và Switch–Switch lần lượt cần loại cáp nào?",
    "options": [
      {
        "key": "a",
        "text": "PC–Switch: Cáp thẳng (Straight-Through) | Switch–Switch: Cáp chéo (Cross-Over)"
      },
      {
        "key": "b",
        "text": "PC–Switch: Cáp chéo | Switch–Switch: Cáp thẳng"
      },
      {
        "key": "c",
        "text": "Cả hai đều bắt buộc dùng cáp chéo"
      },
      {
        "key": "d",
        "text": "Cả hai đều dùng cáp Rollover"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Quy tắc truyền thống: Khác loại thiết bị → Cáp thẳng (2 đầu giống nhau); Cùng loại thiết bị → Cáp chéo (1 đầu T-568A, 1 đầu T-568B).",
    "explanation": {
      "summary": "Khác loại (PC–Switch, Switch–Router) dùng Cáp thẳng; Cùng loại (Switch–Switch, PC–PC, Router–Router, PC–Router) dùng Cáp chéo.",
      "detail": "Chuẩn T-568B: Trắng Cam – Cam – Trắng Lục – Lam – Trắng Lam – Lục – Trắng Nâu – Nâu. T-568A đảo cặp Cam và Lục. Cáp thẳng bấm 2 đầu cùng chuẩn; cáp chéo bấm 1 đầu A, 1 đầu B.",
      "wrongAnalysis": "Nhớ PC và Router được xếp CÙNG nhóm (đều truyền chân 1-2, nhận 3-6) nên nối PC–Router trực tiếp dùng cáp chéo!",
      "tip": "Khác loại = Thẳng | Cùng loại = Chéo (A–B)."
    }
  },
  {
    "id": "NEW-116",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Giao thức ARP",
    "prompt": "PC1 (192.168.1.10/24) muốn ping tới 8.8.8.8 khi bảng ARP Cache đang trống. Gói ARP Request của PC1 gửi theo kiểu nào và hỏi địa chỉ MAC của IP nào?",
    "options": [
      {
        "key": "a",
        "text": "Gửi Broadcast (FF:FF:FF:FF:FF:FF) hỏi địa chỉ MAC của Default Gateway (Router cùng LAN)"
      },
      {
        "key": "b",
        "text": "Gửi Broadcast hỏi trực tiếp địa chỉ MAC của 8.8.8.8"
      },
      {
        "key": "c",
        "text": "Gửi Unicast hỏi địa chỉ MAC của Switch"
      },
      {
        "key": "d",
        "text": "Không cần dùng ARP vì đã biết IP đích 8.8.8.8"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "8.8.8.8 nằm KHÁC mạng LAN với 192.168.1.10/24 — vậy PC1 phải gửi frame tới ai để nhờ chuyển tiếp ra ngoài?",
    "explanation": {
      "summary": "Khác mạng LAN → PC1 gửi ARP Request (Broadcast) hỏi MAC của Default Gateway (Router); Gateway trả lời bằng ARP Reply (Unicast).",
      "detail": "Địa chỉ MAC chỉ có ý nghĩa trong cùng 1 mạng LAN (Layer 2). Do 8.8.8.8 nằm ngoài LAN, PC1 phải đóng gói đích MAC là cổng LAN của Default Gateway.",
      "wrongAnalysis": "Tuyệt đối không hỏi MAC của 8.8.8.8 vì Broadcast ARP không đi qua Router ra Internet được.",
      "tip": "Cùng LAN → ARP hỏi MAC máy đích | Khác LAN → ARP hỏi MAC Default Gateway!"
    }
  },
  {
    "id": "NEW-117",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Truy vết MAC/IP qua 2 Router",
    "prompt": "PC A (192.168.1.10, MAC AA) gửi gói tin tới Server B (10.0.2.20, MAC ZZ) đi qua 2 Router: R1 [trái M1 | phải M2] và R2 [trái M3 | phải M4]. Ở chặng GIỮA hai Router (R1 → R2), 4 địa chỉ trong gói tin là:",
    "options": [
      {
        "key": "a",
        "text": "Src IP: 192.168.1.10, Dest IP: 10.0.2.20 | Src MAC: M2, Dest MAC: M3"
      },
      {
        "key": "b",
        "text": "Src IP: 192.168.1.10, Dest IP: 10.0.2.20 | Src MAC: AA, Dest MAC: ZZ"
      },
      {
        "key": "c",
        "text": "Src IP: 192.168.1.10, Dest IP: 10.0.2.20 | Src MAC: M1, Dest MAC: M4"
      },
      {
        "key": "d",
        "text": "Src IP: M2, Dest IP: M3 | Src MAC: AA, Dest MAC: ZZ"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Không có NAT thì IP nguồn & IP đích KHÔNG ĐỔI qua bao nhiêu Router đi nữa. Còn MAC đổi ở mỗi chặng: cổng RA của R1 → cổng VÀO của R2!",
    "explanation": {
      "summary": "IP nguồn/đích giữ nguyên (192.168.1.10 → 10.0.2.20); MAC chặng R1 → R2 là cổng ra của R1 (M2) → cổng vào của R2 (M3).",
      "detail": "Mỗi lần đi qua Router, Router bóc header L2 cũ và đóng header L2 mới với Src MAC là cổng xuất của nó và Dest MAC là thiết bị kế tiếp (next-hop).",
      "wrongAnalysis": "Hay nhầm lấy M1 (cổng vào R1) hoặc giữ nguyên AA → ZZ (MAC không bao giờ giữ nguyên khi qua Router).",
      "tip": "Qua Router: IP đứng im — MAC đổi theo từng chặng (cổng RA → cổng VÀO)!"
    }
  },
  {
    "id": "NEW-118",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Lỗi sai Default Gateway",
    "prompt": "Một máy tính trong văn phòng có IP và Subnet Mask đúng, nhưng gõ nhầm Default Gateway sang một địa chỉ không tồn tại. Điều gì xảy ra?",
    "options": [
      {
        "key": "a",
        "text": "Máy vẫn ping và truyền file bình thường với các máy CÙNG mạng LAN, nhưng không ra được mạng khác/Internet"
      },
      {
        "key": "b",
        "text": "Máy mất mạng hoàn toàn, không ping được cả máy ngồi ngay bên cạnh"
      },
      {
        "key": "c",
        "text": "Máy vẫn ra Internet bình thường nhờ Switch"
      },
      {
        "key": "d",
        "text": "Windows tự động chuyển IP máy sang 169.254.x.x"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Khi 2 máy ở CÙNG mạng LAN nói chuyện với nhau qua Switch, chúng có cần đụng tới Default Gateway không?",
    "explanation": {
      "summary": "Giao tiếp nội bộ CÙNG mạng LAN chỉ dùng ARP gửi trực tiếp ở tầng 2 nên vẫn hoạt động bình thường; chỉ mất kết nối ra mạng ngoài.",
      "detail": "Default Gateway chỉ được máy tính sử dụng khi IP đích nằm KHÁC mạng con với máy nguồn.",
      "wrongAnalysis": "Sai Gateway không làm hỏng giao tiếp trong cùng LAN và không khiến Windows đổi IP sang APIPA (vì IP đã cấu hình xong).",
      "tip": "Sai Gateway = Nội bộ LAN sống bình thường, chỉ mất lối ra ngoài!"
    }
  },
  {
    "id": "NEW-119",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "TCP vs UDP",
    "prompt": "Tại sao gọi Video / VoIP và phát trực tiếp (Livestream) thường ưu tiên dùng UDP thay vì TCP?",
    "options": [
      {
        "key": "a",
        "text": "Vì UDP không bắt tay, header gọn 8 byte và bỏ qua gói mất để giữ thời gian thực; còn TCP bắt dừng chờ gửi lại gói mất gây giật/trễ"
      },
      {
        "key": "b",
        "text": "Vì UDP đảm bảo không bao giờ mất gói tin trên đường truyền"
      },
      {
        "key": "c",
        "text": "Vì TCP không hỗ trợ truyền dữ liệu âm thanh và hình ảnh"
      },
      {
        "key": "d",
        "text": "Vì UDP có header 20 byte lớn hơn và mã hóa mạnh hơn TCP"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nếu đang gọi điện thoại bị rớt 0,1 giây âm thanh, thà bỏ qua nghe tiếp hay dừng cuộc gọi lại để gửi lại 0,1 giây cũ đó?",
    "explanation": {
      "summary": "UDP phi kết nối (header 8B, không bắt tay, không truyền lại) giữ độ trễ thấp cho ứng dụng thời gian thực; TCP tin cậy (20B) nhưng gửi lại gói mất gây trễ dồn cục.",
      "detail": "TCP thích hợp cho Web, Email, truyền file (không được thiếu 1 byte); UDP thích hợp cho VoIP, Video Call, Game online, DNS, DHCP.",
      "wrongAnalysis": "UDP KHÔNG bảo đảm không mất gói và header UDP (8B) nhỏ hơn TCP (20B).",
      "tip": "Cần chính xác 100% → TCP (20B) | Cần nhanh thời gian thực → UDP (8B)."
    }
  },
  {
    "id": "NEW-120",
    "chapter": "1",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Phân loại mạng LAN/MAN/WAN/PAN",
    "prompt": "Sắp xếp các loại mạng PAN, LAN, MAN, WAN theo phạm vi địa lý tăng dần từ NHỎ NHẤT đến LỚN NHẤT:",
    "options": [
      {
        "key": "a",
        "text": "PAN → LAN → MAN → WAN"
      },
      {
        "key": "b",
        "text": "LAN → PAN → MAN → WAN"
      },
      {
        "key": "c",
        "text": "PAN → MAN → LAN → WAN"
      },
      {
        "key": "d",
        "text": "WAN → MAN → LAN → PAN"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cá nhân (Bluetooth quanh người) → Văn phòng/Tòa nhà → Thành phố → Quốc gia/Toàn cầu.",
    "explanation": {
      "summary": "PAN (cá nhân, vài mét) → LAN (tòa nhà/văn phòng) → MAN (thành phố) → WAN (liên tỉnh/quốc gia/Internet).",
      "detail": "Ví dụ: Tai nghe Bluetooth kết nối điện thoại là PAN; mạng phòng máy trường học là LAN; mạng cáp đô thị là MAN; Internet là WAN lớn nhất.",
      "wrongAnalysis": "Chú ý PAN (Personal Area Network) nhỏ hơn LAN (Local Area Network).",
      "tip": "P – L – M – W (Personal → Local → Metropolitan → Wide)."
    }
  },
  {
    "id": "NEW-201",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Đổi cơ số (Casio)",
    "prompt": "Đổi số nhị phân 11011010 (tách 4 bit: 1101 1010) sang hệ thập phân bằng bảng 8 bit hoặc Casio BASE-N:",
    "options": [
      {
        "key": "a",
        "text": "214"
      },
      {
        "key": "b",
        "text": "218"
      },
      {
        "key": "c",
        "text": "220"
      },
      {
        "key": "d",
        "text": "222"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cộng trọng số tại các vị trí bit 1 (128 + 64 + 16 + 8 + 2), hoặc Casio BASE-N: BIN → 11011010 → = → DEC.",
    "explanation": {
      "summary": "11011010 = 128 + 64 + 16 + 8 + 2 = 218.",
      "detail": "Mẹo nhanh hơn: tổng 8 bit là 255, trừ đi các vị trí bit 0 (32 + 4 + 1 = 37) → 255 − 37 = 218.",
      "wrongAnalysis": "Khi bấm Casio nhớ tách 2 cụm 4 bit (1101 và 1010) để tránh bấm thiếu hoặc thừa số 0.",
      "tip": "Bảng 8 bit: 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 (tổng = 255)."
    }
  },
  {
    "id": "NEW-202",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Đổi thập phân sang nhị phân",
    "prompt": "Đổi giá trị thập phân 197 sang số nhị phân 8 bit:",
    "options": [
      {
        "key": "a",
        "text": "11000101"
      },
      {
        "key": "b",
        "text": "11001001"
      },
      {
        "key": "c",
        "text": "10100101"
      },
      {
        "key": "d",
        "text": "11000110"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "197 = 128 + 64 (=192) + 4 + 1 → bật bit 1 ở đúng 4 vị trí đó (hoặc Casio DEC → 197 → = → BIN lấy 8 số cuối).",
    "explanation": {
      "summary": "197 = 128 + 64 + 4 + 1 → 1100 0101.",
      "detail": "Cộng lần lượt từ trái sang: 128 + 64 = 192 (còn dư 5 = 4 + 1) → vị trí 128, 64, 4, 1 bật 1, còn lại 0.",
      "wrongAnalysis": "11001001 = 201; 11000110 = 198.",
      "tip": "Casio 580VN X: MENU → 3 → x² (DEC) → 197 → = → log (BIN) → lấy 8 số cuối."
    }
  },
  {
    "id": "NEW-203",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "5 Lớp IPv4 & Bẫy 127",
    "prompt": "Lớp A có 7 bit mạng ở octet 1 (2⁷ = 128 giá trị 0–127) nhưng thực tế chỉ có 126 mạng hợp lệ (1–126). Hai dải nào bị loại trừ?",
    "options": [
      {
        "key": "a",
        "text": "0.0.0.0/8 (mặc định/chưa xác định) và 127.0.0.0/8 (Loopback)"
      },
      {
        "key": "b",
        "text": "10.0.0.0/8 (Private) và 127.0.0.0/8 (Loopback)"
      },
      {
        "key": "c",
        "text": "1.0.0.0/8 và 126.0.0.0/8"
      },
      {
        "key": "d",
        "text": "100.64.0.0/10 và 127.0.0.0/8"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Một dải ở đầu (toàn 0) và một dải ngay trước Lớp B (127) dùng tự ping kiểm tra máy.",
    "explanation": {
      "summary": "Lớp A loại trừ 0.0.0.0/8 và 127.0.0.0/8 (Loopback) → còn đúng 126 mạng hợp lệ (1–126).",
      "detail": "Dải 10.0.0.0/8 vẫn nằm trong 126 mạng của Lớp A (chỉ được RFC 1918 chỉ định dùng làm IP Private nội bộ).",
      "wrongAnalysis": "Rất hay bị bẫy chọn 127.0.0.1 thuộc Lớp A — nhớ 127 là Loopback!",
      "tip": "4 mốc biên 5 lớp: 126 (A) – 191 (B) – 223 (C) – 239 (D) – 255 (E)."
    }
  },
  {
    "id": "NEW-204",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Lớp B, D, E",
    "prompt": "Địa chỉ 150.10.2.3 và 239.1.2.3 lần lượt thuộc lớp IPv4 nào, và một mạng Lớp B mặc định (/16) chứa tối đa bao nhiêu host dùng được?",
    "options": [
      {
        "key": "a",
        "text": "Lớp B và Lớp D (Multicast) | 65.534 host (2¹⁶ − 2)"
      },
      {
        "key": "b",
        "text": "Lớp A và Lớp E | 65.536 host"
      },
      {
        "key": "c",
        "text": "Lớp B và Lớp C | 254 host"
      },
      {
        "key": "d",
        "text": "Lớp C và Lớp D | 16.384 host"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhìn octet đầu so với 4 mốc 126 – 191 – 223 – 239. Số host luôn phải trừ 2 (Network & Broadcast)!",
    "explanation": {
      "summary": "150 ∈ [128–191] → Lớp B (2¹⁶ − 2 = 65.534 host); 239 ∈ [224–239] → Lớp D (Multicast).",
      "detail": "Lớp D (224–239) dành cho truyền thông 1-đến-nhiều và không có Subnet Mask mặc định; Lớp E (240–255) dành cho nghiên cứu.",
      "wrongAnalysis": "Hay quên trừ 2 nên chọn 65.536, hoặc nhầm 16.384 (đó là số mạng Lớp B, không phải số host).",
      "tip": "Số host dùng được = 2ʰ − 2: Lớp C = 254 | Lớp B = 65.534 | Lớp A = 16.777.214."
    }
  },
  {
    "id": "NEW-205",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Bẫy IP Private / Public",
    "prompt": "Trong 4 địa chỉ sau, có BAO NHIÊU địa chỉ là IP PUBLIC (được phép định tuyến trực tiếp trên Internet)? (1) 172.15.10.1  (2) 172.31.255.1  (3) 172.32.0.5  (4) 192.169.1.1",
    "options": [
      {
        "key": "a",
        "text": "1 địa chỉ"
      },
      {
        "key": "b",
        "text": "2 địa chỉ"
      },
      {
        "key": "c",
        "text": "3 địa chỉ"
      },
      {
        "key": "d",
        "text": "Cả 4 địa chỉ"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Private Lớp B chỉ chạy từ 172.16 đến 172.31; Private Lớp C phải là 192.168 (không phải 192.169)!",
    "explanation": {
      "summary": "Có 3 địa chỉ Public: (1) 172.15, (3) 172.32, (4) 192.169. Chỉ (2) 172.31.255.1 là Private.",
      "detail": "3 dải IP Private RFC 1918: 10.0.0.0/8 | 172.16.0.0/12 (172.16–172.31) | 192.168.0.0/16.",
      "wrongAnalysis": "Đề thi cực kỳ hay bẫy bằng 172.15, 172.32 và 192.169 — nhìn lướt dễ tưởng nhầm là Private!",
      "tip": "Khắc cốt ghi tâm: 172.16 → 172.31 mới là Private!"
    }
  },
  {
    "id": "NEW-206",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "APIPA & CGNAT",
    "prompt": "Hai dải địa chỉ 169.254.0.0/16 và 100.64.0.0/10 (100.64–100.127) lần lượt là gì?",
    "options": [
      {
        "key": "a",
        "text": "APIPA (Windows tự gán khi mất DHCP) và CGNAT (ISP thực hiện NAT 2 lớp)"
      },
      {
        "key": "b",
        "text": "Loopback và Private Lớp A"
      },
      {
        "key": "c",
        "text": "CGNAT và APIPA"
      },
      {
        "key": "d",
        "text": "Multicast OSPF và Limited Broadcast"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "169.254 xuất hiện khi Windows gọi DHCP mãi không ai trả lời; 100.64/10 xuất hiện trên cổng WAN Modem nhà mạng.",
    "explanation": {
      "summary": "169.254.0.0/16 = APIPA (mất DHCP Server); 100.64.0.0/10 = CGNAT (Carrier-Grade NAT của nhà mạng ISP).",
      "detail": "Với CGNAT, gói tin qua 2 lớp NAT: LAN (192.168.x.x) → Modem NAT thành WAN 100.64–127.x.x → ISP CGNAT thành IP Public chung.",
      "wrongAnalysis": "Không nhầm 100.64–127 với IP Public hoặc APIPA.",
      "tip": "169.254 = mất DHCP (APIPA) | 100.64–127 = NAT 2 lớp (CGNAT)."
    }
  },
  {
    "id": "NEW-207",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Multicast định tuyến",
    "prompt": "Trong dải Multicast 224.0.0.x, địa chỉ dành cho OSPF, RIPv2 và EIGRP lần lượt là:",
    "options": [
      {
        "key": "a",
        "text": "OSPF: 224.0.0.5 & 224.0.0.6 | RIPv2: 224.0.0.9 | EIGRP: 224.0.0.10"
      },
      {
        "key": "b",
        "text": "OSPF: 224.0.0.9 | RIPv2: 224.0.0.5 | EIGRP: 224.0.0.2"
      },
      {
        "key": "c",
        "text": "OSPF: 224.0.0.1 | RIPv2: 224.0.0.2 | EIGRP: 224.0.0.5"
      },
      {
        "key": "d",
        "text": "Cả 3 giao thức đều gửi Broadcast 255.255.255.255"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ theo thứ tự tăng dần: .1 (mọi máy), .2 (mọi Router), .5/.6 (OSPF), .9 (RIPv2), .10 (EIGRP).",
    "explanation": {
      "summary": "OSPF dùng 224.0.0.5 (mọi router OSPF) & .6 (DR/BDR); RIPv2 dùng .9; EIGRP dùng .10.",
      "detail": "Ngoài ra 224.0.0.1 là mọi host trong LAN và 224.0.0.2 là mọi router trong LAN.",
      "wrongAnalysis": "Chỉ RIPv1 cũ mới gửi Broadcast 255.255.255.255; RIPv2, OSPF, EIGRP đều dùng Multicast.",
      "tip": ".5/.6 = OSPF | .9 = RIPv2 | .10 = EIGRP."
    }
  },
  {
    "id": "NEW-208",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "3 loại NAT & PAT",
    "prompt": "Văn phòng 100 nhân viên truy cập Internet cùng lúc chỉ bằng 1 địa chỉ IP Public duy nhất. Router dùng kỹ thuật nào và phân biệt gói trả về cho từng máy nhờ yếu tố nào?",
    "options": [
      {
        "key": "a",
        "text": "PAT (NAT Overload) — phân biệt từng phiên bằng số hiệu cổng nguồn (Source Port) trong bảng dịch"
      },
      {
        "key": "b",
        "text": "NAT tĩnh (Static NAT) — ánh xạ cố định 1–1 theo địa chỉ MAC"
      },
      {
        "key": "c",
        "text": "NAT động (Dynamic NAT) — cấp mỗi máy 1 IP Public riêng"
      },
      {
        "key": "d",
        "text": "Proxy ARP — gửi Broadcast cho 100 máy tự lọc"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Tên kỹ thuật có chữ P (Port) — nhiều máy chia sẻ 1 IP Public nhờ gắn số gì khác nhau cho mỗi kết nối?",
    "explanation": {
      "summary": "PAT (Port Address Translation / NAT Overload) cho nhiều máy dùng chung 1 IP Public bằng cách gán mỗi phiên 1 Source Port duy nhất.",
      "detail": "Static NAT (1–1) dùng để public Web/Mail Server nội bộ; Dynamic NAT dùng 1 pool nhiều IP Public; PAT phổ biến nhất ở nhà và văn phòng.",
      "wrongAnalysis": "Router không dùng MAC để phân biệt phiên đi Internet vì MAC thay đổi qua từng chặng.",
      "tip": "1–1 Server = Static NAT | Nhiều máy → 1 IP Public = PAT (theo Source Port)!"
    }
  },
  {
    "id": "NEW-209",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Bảng CIDR nhanh",
    "prompt": "Subnet Mask 255.255.255.240 tương ứng với ký hiệu CIDR nào và mỗi mạng con chứa tối đa bao nhiêu host dùng được?",
    "options": [
      {
        "key": "a",
        "text": "/28 — 14 host"
      },
      {
        "key": "b",
        "text": "/27 — 30 host"
      },
      {
        "key": "c",
        "text": "/28 — 16 host"
      },
      {
        "key": "d",
        "text": "/29 — 6 host"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Lấy 256 − 240 = Bước nhảy (2ʰ) → từ h suy ra Prefix = 32 − h và số host = Bước nhảy − 2!",
    "explanation": {
      "summary": "Bước nhảy = 256 − 240 = 16 = 2⁴ → h = 4 → Prefix = 32 − 4 = /28; số host dùng được = 16 − 2 = 14.",
      "detail": "Bảng 7 dòng chuẩn: /24(.0, 254h) • /25(.128, 126h) • /26(.192, 62h) • /27(.224, 30h) • /28(.240, 14h) • /29(.248, 6h) • /30(.252, 2h).",
      "wrongAnalysis": "Hay quên trừ 2 (chọn nhầm 16 host thay vì 14).",
      "tip": "Bước nhảy = 256 − Mask | Host dùng được = Bước nhảy − 2."
    }
  },
  {
    "id": "NEW-210",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Tìm Network & Broadcast (Casio)",
    "prompt": "Cho IP 192.168.15.200/27 (Mask 255.255.255.224, Bước nhảy = 32). Địa chỉ Network ID, Broadcast và dải Host hợp lệ là:",
    "options": [
      {
        "key": "a",
        "text": "Network: .192 | Broadcast: .223 | Host: .193 – .222"
      },
      {
        "key": "b",
        "text": "Network: .192 | Broadcast: .224 | Host: .193 – .223"
      },
      {
        "key": "c",
        "text": "Network: .160 | Broadcast: .191 | Host: .161 – .190"
      },
      {
        "key": "d",
        "text": "Network: .192 | Broadcast: .207 | Host: .193 – .206"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Casio Base-N (Dec): bấm '200 and 224 =' ra Network ID; rồi lấy Network + 32 − 1 ra Broadcast!",
    "explanation": {
      "summary": "200 and 224 = 192 (Network ID); Broadcast = 192 + 32 − 1 = 223; Host hợp lệ: .193 – .222.",
      "detail": "Cách nhẩm bội của 32: 0, 32, 64, 96, 128, 160, 192, 224 → số 200 nằm trong đoạn [192, 223].",
      "wrongAnalysis": ".224 là Network ID của mạng con kế tiếp, không phải Broadcast của mạng .192!",
      "tip": "Casio 580: BASE-N (Dec) → IP and Mask = Network | Broadcast = Net + Bước nhảy − 1."
    }
  },
  {
    "id": "NEW-211",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Bẫy Cùng / Khác mạng",
    "prompt": "PC1 (192.168.10.62/26) và PC2 (192.168.10.65/26) cắm chung vào 1 Switch (không có Router). Hai máy có ping trực tiếp được nhau không?",
    "options": [
      {
        "key": "a",
        "text": "Không, vì PC1 ở mạng .0/26 (.0–.63), còn PC2 ở mạng .64/26 (.64–.127) — KHÁC MẠNG!"
      },
      {
        "key": "b",
        "text": "Có, vì chỉ cách nhau 3 địa chỉ và cắm chung Switch"
      },
      {
        "key": "c",
        "text": "Có, vì đều bắt đầu bằng 192.168.10"
      },
      {
        "key": "d",
        "text": "Không, vì .62 là địa chỉ Broadcast của /26"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mask /26 là .192 (bước nhảy 64). Bấm Casio '62 and 192' và '65 and 192' xem có ra cùng 1 mạng không!",
    "explanation": {
      "summary": "62 and 192 = 0 (mạng .0–.63); 65 and 192 = 64 (mạng .64–.127) → Khác mạng nên bắt buộc phải qua Router!",
      "detail": "Dù .62 và .65 đứng gần nhau nhưng bị ngăn cách bởi ranh giới Broadcast .63 và Network .64.",
      "wrongAnalysis": "Cực hay bị đánh lừa vì thấy 2 số sát nhau mà không kiểm tra ranh giới bước nhảy 64.",
      "tip": "Kiểm tra cùng mạng: bấm IP and Mask cho cả 2 máy — giống nhau mới cùng mạng!"
    }
  },
  {
    "id": "NEW-212",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Địa chỉ không gán được PC",
    "prompt": "Cho mạng con 192.168.20.144/28 (Bước nhảy = 16). Địa chỉ nào sau đây KHÔNG THỂ gán cho một máy tính thuộc mạng này?",
    "options": [
      {
        "key": "a",
        "text": "192.168.20.145"
      },
      {
        "key": "b",
        "text": "192.168.20.150"
      },
      {
        "key": "c",
        "text": "192.168.20.158"
      },
      {
        "key": "d",
        "text": "192.168.20.159"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Tính Broadcast = 144 + 16 − 1. Địa chỉ Network đầu dải và Broadcast cuối dải đều cấm gán cho máy tính!",
    "explanation": {
      "summary": "Mạng .144/28 chạy từ .144 (Network) đến 144 + 16 − 1 = .159 (Broadcast) → .159 cấm gán cho PC!",
      "detail": "Dải host hợp lệ của 192.168.20.144/28 là từ .145 đến .158 (đúng 14 máy).",
      "wrongAnalysis": "Các địa chỉ .145, .150, .158 đều nằm trong dải host hợp lệ.",
      "tip": "Mọi mạng con đều cấm gán 2 đầu mút: Network ID và Broadcast."
    }
  },
  {
    "id": "NEW-213",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "FLSM theo số mạng con",
    "prompt": "Chia đều (FLSM) mạng 192.168.5.0/24 thành ít nhất 6 mạng con bằng nhau. Cần mượn tối thiểu mấy bit, Prefix mới là gì và mỗi mạng tối đa mấy host?",
    "options": [
      {
        "key": "a",
        "text": "Mượn 3 bit → /27 → 30 host/mạng"
      },
      {
        "key": "b",
        "text": "Mượn 2 bit → /26 → 62 host/mạng"
      },
      {
        "key": "c",
        "text": "Mượn 3 bit → /27 → 32 host/mạng"
      },
      {
        "key": "d",
        "text": "Mượn 4 bit → /28 → 14 host/mạng"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Tìm n nhỏ nhất sao cho 2ⁿ ≥ 6 → Prefix mới = 24 + n → Host = 2^(32 − Prefix mới) − 2.",
    "explanation": {
      "summary": "2² = 4 < 6 (thiếu) → 2³ = 8 ≥ 6 (đủ) → mượn 3 bit → 24 + 3 = /27; còn 5 bit host → 2⁵ − 2 = 30 host/mạng.",
      "detail": "Với /27 (Mask 255.255.255.224), ta chia được 8 mạng con (đủ yêu cầu 6 mạng), mỗi mạng có 30 địa chỉ host dùng được.",
      "wrongAnalysis": "Đừng quên trừ 2 khi tính số host (32 − 2 = 30).",
      "tip": "Cần K mạng → chọn n nhỏ nhất thỏa 2ⁿ ≥ K."
    }
  },
  {
    "id": "NEW-214",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "FLSM theo số máy",
    "prompt": "Một phòng ban cần cấp IP cho 45 máy tính. Để tiết kiệm IP nhất mà vẫn đủ dùng, cần chọn Prefix và Subnet Mask nào?",
    "options": [
      {
        "key": "a",
        "text": "/26 (255.255.255.192)"
      },
      {
        "key": "b",
        "text": "/27 (255.255.255.224)"
      },
      {
        "key": "c",
        "text": "/25 (255.255.255.128)"
      },
      {
        "key": "d",
        "text": "/28 (255.255.255.240)"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Tra cột số host dùng được (254, 126, 62, 30, 14, 6, 2) chọn số nhỏ nhất nhưng vẫn ≥ 45!",
    "explanation": {
      "summary": "/27 chỉ có 30 host (thiếu); /26 có 62 host ≥ 45 (vừa đủ và tiết kiệm nhất) → Mask 255.255.255.192.",
      "detail": "/25 (126 host) tuy đủ nhưng lãng phí tới 81 địa chỉ IP.",
      "wrongAnalysis": "Cẩn thận chọn nhầm /27 (chỉ chứa 30 host < 45).",
      "tip": "Cần M host → chọn h nhỏ nhất thỏa 2ʰ − 2 ≥ M → Prefix = 32 − h."
    }
  },
  {
    "id": "NEW-215",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Subnet cụm 3 (/20)",
    "prompt": "Mạng 172.16.0.0/20 có Subnet Mask là gì, và địa chỉ Broadcast + mạng con kế tiếp của nó lần lượt là bao nhiêu?",
    "options": [
      {
        "key": "a",
        "text": "Mask: 255.255.240.0 | Broadcast: 172.16.15.255 | Mạng kế: 172.16.16.0/20"
      },
      {
        "key": "b",
        "text": "Mask: 255.255.248.0 | Broadcast: 172.16.7.255 | Mạng kế: 172.16.8.0/20"
      },
      {
        "key": "c",
        "text": "Mask: 255.255.240.0 | Broadcast: 172.16.16.255 | Mạng kế: 172.16.17.0/20"
      },
      {
        "key": "d",
        "text": "Mask: 255.255.224.0 | Broadcast: 172.16.31.255 | Mạng kế: 172.16.32.0/20"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Bước nhảy cụm 3 = 2^(24 − 20) = 16 → Mask = 255.255.(256 − 16).0. Cộng 16 vào cụm 3 ra mạng kế, lùi 1 số ra Broadcast!",
    "explanation": {
      "summary": "/20 nhảy 16 ở cụm 3 → Mask 255.255.240.0; Mạng kế 172.16.16.0/20 → Broadcast lùi 1 số là 172.16.15.255.",
      "detail": "Nhớ kiểu đồng hồ Giờ:Phút — lùi 1 số ngay trước 16.0 là 15.255!",
      "wrongAnalysis": "Hay lùi nhầm thành 16.255 hoặc tính sai bước nhảy ở cụm 4.",
      "tip": "Với /17–/23: Bước nhảy cụm 3 = 2^(24 − Prefix) | Broadcast = (cụm 3 mạng kế − 1).255."
    }
  },
  {
    "id": "NEW-216",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Bẫy Host của /22",
    "prompt": "Xét mạng 10.1.4.0/22 (Bước nhảy = 4 ở cụm 3, dải từ 10.1.4.0 đến 10.1.7.255). Khẳng định nào ĐÚNG về hai địa chỉ 10.1.5.255 và 10.1.6.0?",
    "options": [
      {
        "key": "a",
        "text": "Cả hai đều là địa chỉ HOST HỢP LỆ gán bình thường cho máy tính trong mạng 10.1.4.0/22"
      },
      {
        "key": "b",
        "text": "10.1.5.255 là Broadcast và 10.1.6.0 là Network ID nên cấm gán cho máy tính"
      },
      {
        "key": "c",
        "text": "Chỉ 10.1.6.0 gán được cho PC, còn 10.1.5.255 là Broadcast"
      },
      {
        "key": "d",
        "text": "Cả hai đều nằm ngoài mạng 10.1.4.0/22"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Trong nguyên khối 10.1.4.0 → 10.1.7.255, chỉ có ĐÚNG 2 địa chỉ đầu–cuối là bị cấm gán cho PC thôi!",
    "explanation": {
      "summary": "Chỉ 10.1.4.0 (Network) và 10.1.7.255 (Broadcast) bị cấm; mọi địa chỉ nằm giữa (kể cả đuôi .0 hay .255 như 10.1.5.255 và 10.1.6.0) đều là HOST HỢP LỆ!",
      "detail": "Một mạng /22 có 2¹⁰ − 2 = 1.022 host liên tục trải dài qua 4 giá trị cụm 3 (.4, .5, .6, .7).",
      "wrongAnalysis": "Thói quen từ /24 làm nhiều người cứ thấy đuôi .0 hoặc .255 là nghĩ ngay không gán được — sai khi prefix < /24!",
      "tip": "Prefix < /24: đuôi .0 / .255 nằm giữa dải VẪN LÀ HOST HỢP LỆ!"
    }
  },
  {
    "id": "NEW-217",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Chia VLSM (4 bước)",
    "prompt": "Chia VLSM mạng 192.168.1.0/24 cho: Kế toán (100 host), Kinh doanh (50 host), Kỹ thuật (25 host) và 1 liên kết WAN (2 host). Địa chỉ mạng của Kỹ thuật và WAN lần lượt là:",
    "options": [
      {
        "key": "a",
        "text": "Kỹ thuật: 192.168.1.192/27 | WAN: 192.168.1.224/30"
      },
      {
        "key": "b",
        "text": "Kỹ thuật: 192.168.1.128/27 | WAN: 192.168.1.160/30"
      },
      {
        "key": "c",
        "text": "Kỹ thuật: 192.168.1.192/28 | WAN: 192.168.1.208/30"
      },
      {
        "key": "d",
        "text": "Kỹ thuật: 192.168.1.192/26 | WAN: 192.168.1.252/30"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cắt nối tiếp từ Lớn → Nhỏ: 100h dùng khối 128 (.0–.127); 50h dùng khối 64 (.128–.191); tiếp theo cắt khối 32 cho 25h và khối 4 cho WAN!",
    "explanation": {
      "summary": "Kế toán: .0/25 (.0–.127) → Kinh doanh: .128/26 (.128–.191) → Kỹ thuật (25h → khối 32): .192/27 (.192–.223) → WAN (2h → khối 4): .224/30 (.224–.227).",
      "detail": "Kiểm tra quy tắc chia hết: 0÷128=0, 128÷64=2, 192÷32=6, 224÷4=56 (đều chẵn!).",
      "wrongAnalysis": "Phòng 25 host không được dùng /28 (chỉ có 14 host) mà phải dùng /27 (30 host).",
      "tip": "VLSM: Xếp Lớn → Nhỏ → Chọn khối → Cắt nối tiếp → Kiểm tra Network ÷ Khối chẵn!"
    }
  },
  {
    "id": "NEW-218",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Quy tắc VLSM & CIDR",
    "prompt": "Vì sao địa chỉ mạng con 10.0.0.32/26 SAI quy tắc chia VLSM, và mạng dùng VLSM đòi hỏi giao thức định tuyến loại nào?",
    "options": [
      {
        "key": "a",
        "text": "Vì 32 không chia hết cho kích thước khối 64 của /26 | Đòi hỏi giao thức classless (RIPv2, OSPF, EIGRP, BGP-4)"
      },
      {
        "key": "b",
        "text": "Vì 10.0.0.x là IP Public không được chia VLSM | Đòi hỏi giao thức classful (RIPv1)"
      },
      {
        "key": "c",
        "text": "Vì /26 chỉ chứa được 14 host | Không cần giao thức định tuyến"
      },
      {
        "key": "d",
        "text": "Địa chỉ 10.0.0.32/26 hoàn toàn hợp lệ trong VLSM"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kích thước khối của /26 là 64 — thử chia 32 cho 64 xem có chẵn không? Giao thức định tuyến phải gửi kèm Subnet Mask gọi là gì?",
    "explanation": {
      "summary": "Network ID bắt buộc chia hết cho kích thước khối (32 ÷ 64 lẻ → sai!). VLSM cần giao thức classless (gửi kèm Subnet Mask).",
      "detail": "Với /26 (khối 64), Network ID hợp lệ chỉ có thể là bội của 64 (.0, .64, .128, .192). Các giao thức classless gồm RIPv2, OSPF, EIGRP, BGP-4.",
      "wrongAnalysis": "RIPv1 là giao thức classful (không gửi kèm Subnet Mask) nên không hỗ trợ VLSM.",
      "tip": "Mẹo kiểm tra VLSM 1 giây: lấy Network ID chia cho Khối — lẻ là SAI ngay!"
    }
  },
  {
    "id": "NEW-219",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Rút gọn & Khôi phục IPv6",
    "prompt": "Rút gọn ĐÚNG chuẩn nhất địa chỉ IPv6 FE80:0000:0000:0000:0200:005E:0000:0001, và địa chỉ rút gọn 2001:DB8::A:1 đang nén mấy nhóm '0000'?",
    "options": [
      {
        "key": "a",
        "text": "FE80::200:5E:0:1 | Đang nén 4 nhóm '0000'"
      },
      {
        "key": "b",
        "text": "FE80::2:5E::1 | Đang nén 4 nhóm '0000'"
      },
      {
        "key": "c",
        "text": "FE80:0:0:0:200:5E::1 | Đang nén 3 nhóm '0000'"
      },
      {
        "key": "d",
        "text": "FE80::200:5E:0:1 | Đang nén 2 nhóm '0000'"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Chỉ bỏ số 0 ĐẦU nhóm (0200 → 200, cấm bỏ 0 cuối!), dùng :: đúng 1 lần cho cụm dài hơn. IPv6 luôn có 8 nhóm → lấy 8 trừ số nhóm đang hiện!",
    "explanation": {
      "summary": "FE80::200:5E:0:1 (nén cụm 3 nhóm 0 đầu, giữ 0 cuối của 200); 2001:DB8::A:1 hiện 4 nhóm → nén 8 − 4 = 4 nhóm '0000'.",
      "detail": "IPv6 dài 128 bit = 8 nhóm × 16 bit (4 ký tự Hex). IPv6 tự cấu hình SLAAC, không cần NAT và KHÔNG CÓ địa chỉ Broadcast.",
      "wrongAnalysis": "Hai lỗi sai kinh điển nhất: dùng :: tới 2 lần và xóa mất số 0 đứng cuối (0200 thành 2).",
      "tip": "IPv6 = 8 nhóm | Bỏ 0 ĐẦU | Dùng :: đúng 1 lần (ưu tiên cụm dài)."
    }
  },
  {
    "id": "NEW-220",
    "chapter": "2",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "EUI-64 & 7 loại IPv6",
    "prompt": "Tạo Interface ID theo EUI-64 từ địa chỉ MAC 5C:26:0A:11:22:33 (Casio Hex: 5C xor 2 = 5E) và cho biết prefix 2000::/3, FC00::/7, FE80::/10 lần lượt là loại IPv6 nào?",
    "options": [
      {
        "key": "a",
        "text": "5E26:0AFF:FE11:2233 | Global Unicast (Public), Unique Local (Private), Link-local"
      },
      {
        "key": "b",
        "text": "5C26:0AFF:FE11:2233 | Link-local, Global Unicast, Multicast"
      },
      {
        "key": "c",
        "text": "5E26:0A11:2233:FFFE | Global Unicast, Multicast, Loopback"
      },
      {
        "key": "d",
        "text": "5A26:0AFF:FE11:2233 | Unique Local, Global Unicast, Anycast"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Chèn FFFE vào giữa MAC + đổi ký tự thứ 2 theo cặp C ↔ E (hoặc 5C xor 2 = 5E). So 3 prefix: 2000 = Public, FC00 = Private, FE80 = Link-local!",
    "explanation": {
      "summary": "EUI-64: 5C26:0AFF:FE11:2233 → đảo bit thứ 7 (5C → 5E) = 5E26:0AFF:FE11:2233. 2000::/3 = Public, FC00::/7 = Private, FE80::/10 = Link-local.",
      "detail": "Các loại IPv6 còn lại: ::1/128 (Loopback), ::/128 (Unspecified), FF00::/8 (Multicast), Anycast (gửi máy gần nhất trong nhóm).",
      "wrongAnalysis": "Hay quên đảo bit thứ 7 (giữ nguyên 5C) hoặc chèn FFFE ra tận cuối thay vì vào chính giữa.",
      "tip": "EUI-64 = Chèn FFFE giữa + Casio Hex (byte đầu xor 2) hoặc cặp 0↔2, 1↔3, 4↔6, 5↔7, 8↔A, 9↔B, C↔E, D↔F!"
    }
  },
  {
    "id": "NEW-301",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Đọc bảng định tuyến & TTL",
    "prompt": "Trong kết quả lệnh 'show ip route':  O 192.168.4.0/24 [110/2] via 10.0.13.2, Gi0/2 — các ký hiệu 'O', '110', '2' và '10.0.13.2' lần lượt có nghĩa là gì?",
    "options": [
      {
        "key": "a",
        "text": "OSPF | Administrative Distance (AD) = 110 | Metric = 2 | Next-hop = 10.0.13.2"
      },
      {
        "key": "b",
        "text": "OSPF | Metric = 110 | AD = 2 | Default Gateway = 10.0.13.2"
      },
      {
        "key": "c",
        "text": "RIP | AD = 110 | Số hop = 2 | Địa chỉ Broadcast = 10.0.13.2"
      },
      {
        "key": "d",
        "text": "Connected | Số cổng = 110 | VLAN = 2 | IP cổng vào = 10.0.13.2"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Chữ O là giao thức định tuyến phổ biến nhất trong doanh nghiệp; trong ngoặc [a/b] thì số TRƯỚC là độ tin cậy (AD), số SAU là chi phí (Metric)!",
    "explanation": {
      "summary": "O = OSPF | [110/2] = [AD / Metric] | via 10.0.13.2 = địa chỉ Next-hop (Router kế tiếp).",
      "detail": "Mã nguồn bảng định tuyến: C (Connected), L (Local), S (Static), R (RIP), O (OSPF), D (EIGRP), B (BGP), * (ứng viên Default Route). Mỗi lần qua Router, TTL giảm 1 (TTL = 0 → hủy & gửi ICMP Time Exceeded).",
      "wrongAnalysis": "Hay đảo ngược AD và Metric trong cặp [110/2] — luôn nhớ AD đứng trước, Metric đứng sau!",
      "tip": "[AD / Metric] — giống bảng chữ cái: A đứng trước M!"
    }
  },
  {
    "id": "NEW-302",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Bảng AD mặc định",
    "prompt": "Giá trị Administrative Distance (AD) mặc định của các nguồn định tuyến Connected, Static, EIGRP (Internal), OSPF và RIP lần lượt là:",
    "options": [
      {
        "key": "a",
        "text": "0 | 1 | 90 | 110 | 120"
      },
      {
        "key": "b",
        "text": "1 | 0 | 110 | 90 | 120"
      },
      {
        "key": "c",
        "text": "0 | 1 | 120 | 110 | 90"
      },
      {
        "key": "d",
        "text": "0 | 5 | 90 | 115 | 200"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "AD chạy từ 0–255, càng nhỏ càng tin cậy (tự nối trực tiếp là 0, khai báo tay là 1, rồi EIGRP → OSPF → RIP tăng dần).",
    "explanation": {
      "summary": "Connected = 0 | Static = 1 | EIGRP Internal = 90 | OSPF = 110 | RIP = 120.",
      "detail": "Các AD khác: EIGRP summary = 5, eBGP = 20, IS-IS = 115, EIGRP External = 170, iBGP = 200, 255 = không bao giờ tin cậy/không dùng.",
      "wrongAnalysis": "Hay nhầm giữa OSPF (110) và RIP (120) — OSPF hiện đại và tin cậy hơn RIP nên số AD nhỏ hơn.",
      "tip": "Dãy 5 số vàng: 0 – 1 – 90 – 110 – 120 (C – S – E – O – R)."
    }
  },
  {
    "id": "NEW-303",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Longest Prefix Match vs AD ⭐",
    "prompt": "Bảng định tuyến của Router có 2 tuyến: 10.1.0.0/16 (Static, AD = 1) và 10.1.1.0/24 (RIP, AD = 120). Gói tin có IP đích 10.1.1.5 sẽ được Router chuyển đi theo tuyến nào?",
    "options": [
      {
        "key": "a",
        "text": "Đi theo tuyến RIP 10.1.1.0/24 vì quy tắc Longest Prefix Match (/24 dài hơn /16 thắng bất chấp AD!)"
      },
      {
        "key": "b",
        "text": "Đi theo tuyến Static 10.1.0.0/16 vì AD = 1 nhỏ hơn AD = 120"
      },
      {
        "key": "c",
        "text": "Cân bằng tải (ECMP) trên cả 2 tuyến"
      },
      {
        "key": "d",
        "text": "Router hủy gói tin do xung đột giữa Static và RIP"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ví von Google Maps: chỉ rõ tận 'Phường Linh Trung' (/24) luôn chính xác hơn chỉ chung chung 'TP.HCM' (/16), bất chấp ai là người chỉ!",
    "explanation": {
      "summary": "Khi chuyển tiếp gói tin giữa các prefix khác nhau, Longest Prefix Match (/24 > /16) LUÔN THẮNG — KHÔNG xét AD hay Metric!",
      "detail": "AD chỉ dùng để so sánh khi 2 giao thức cùng quảng bá CHÍNH XÁC 1 mạng đích có CÙNG prefix (vd cả 2 đều là 10.1.1.0/24).",
      "wrongAnalysis": "Đây là câu bẫy số 1 của Chương 3 — rất nhiều người nhìn thấy AD = 1 của Static là khoanh ngay mà quên kiểm tra /24 vs /16!",
      "tip": "Khác /X → Longest Prefix Match thắng | Cùng /X → AD nhỏ thắng → Metric nhỏ thắng!"
    }
  },
  {
    "id": "NEW-304",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Floating Static Route",
    "prompt": "Mạng đang chạy đường chính bằng giao thức OSPF (AD = 110). Kỹ sư muốn tạo một tuyến định tuyến tĩnh dự phòng (Floating Static) chỉ tự động kích hoạt khi đường OSPF bị đứt. Cần cấu hình AD cho tuyến tĩnh đó thế nào?",
    "options": [
      {
        "key": "a",
        "text": "Đặt AD CAO HƠN 110 (ví dụ: ip route ... 130)"
      },
      {
        "key": "b",
        "text": "Giữ nguyên AD mặc định = 1"
      },
      {
        "key": "c",
        "text": "Đặt AD = 0"
      },
      {
        "key": "d",
        "text": "Đặt AD = 90 (nhỏ hơn 110)"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Floating Static giống 'lốp dự phòng cất trong cốp' — muốn bình thường nó ẩn đi để OSPF (110) chạy trước thì độ tin cậy (AD) của nó phải kém hơn (số lớn hơn) hay tốt hơn?",
    "explanation": {
      "summary": "Floating Static phải đặt AD CAO HƠN đường chính (vd > 110) để bình thường không vào bảng định tuyến; khi đường chính đứt mới tự động trồi lên!",
      "detail": "Lưu ý giới hạn của Floating Static: chỉ tự chuyển khi cổng ra bị down hoặc mất đường đến next-hop, không phát hiện được sự cố xa hơn next-hop.",
      "wrongAnalysis": "Nếu để AD = 1 (hoặc < 110), tuyến tĩnh sẽ đè chết OSPF và chạy luôn làm đường chính!",
      "tip": "Floating Static = Dự phòng → AD PHẢI LỚN HƠN đường chính!"
    }
  },
  {
    "id": "NEW-305",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "IGP vs EGP & BGP-4",
    "prompt": "Phân biệt nhóm giao thức IGP và EGP: giao thức duy nhất chạy ở mức EGP giữa các Hệ tự trị (AS) trên Internet là gì, dùng cổng nào và chống vòng lặp bằng thuộc tính gì?",
    "options": [
      {
        "key": "a",
        "text": "BGP-4 — cổng TCP 179 — chống lặp bằng thuộc tính AS_PATH"
      },
      {
        "key": "b",
        "text": "OSPF — cổng UDP 520 — chống lặp bằng Split Horizon"
      },
      {
        "key": "c",
        "text": "EIGRP — cổng TCP 179 — chống lặp bằng Hop count 16"
      },
      {
        "key": "d",
        "text": "RIPv2 — cổng UDP 53 — chống lặp bằng Dijkstra"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Giao thức định tuyến xương sống của toàn bộ Internet (gồm eBGP và iBGP), chạy trên TCP cổng 179!",
    "explanation": {
      "summary": "BGP-4 (Path Vector) là giao thức EGP duy nhất trên Internet, chạy TCP 179, chống vòng lặp bằng AS_PATH (thấy ASN của mình trong danh sách thì bỏ).",
      "detail": "IGP (chạy trong 1 AS): RIP, EIGRP, OSPF, IS-IS (ưu tiên hội tụ nhanh theo metric kỹ thuật). EGP (giữa các AS như VNPT–Viettel–FPT): BGP-4 (ưu tiên chính sách & ổn định).",
      "wrongAnalysis": "UDP 520 là cổng của RIP; OSPF và EIGRP thuộc IGP, không phải EGP.",
      "tip": "Internet / Giữa các AS / TCP 179 / AS_PATH → chọn ngay BGP-4!"
    }
  },
  {
    "id": "NEW-306",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "RIPv1 vs RIPv2 & Timers",
    "prompt": "Phát biểu nào ĐÚNG về giao thức định tuyến RIP?",
    "options": [
      {
        "key": "a",
        "text": "Metric là số hop (tối đa 15, hop = 16 là không đến được), cổng UDP 520; RIPv2 hỗ trợ classless/VLSM và dùng Multicast 224.0.0.9"
      },
      {
        "key": "b",
        "text": "Metric là băng thông + độ trễ, không giới hạn số hop"
      },
      {
        "key": "c",
        "text": "RIPv1 hỗ trợ VLSM và gửi Multicast 224.0.0.5"
      },
      {
        "key": "d",
        "text": "Chu kỳ cập nhật (Update Timer) của RIP là 10 giây và Dead Timer là 40 giây"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "RIP tính đường bằng số chặng nhảy (tối đa 15), dùng UDP 520; còn 10s/40s là timer của OSPF!",
    "explanation": {
      "summary": "RIP (Distance Vector): Metric = số hop (max 15, 16 = unreachable), UDP 520; RIPv2 classless, hỗ trợ VLSM, Multicast 224.0.0.9, xác thực MD5 qua key chain.",
      "detail": "4 bộ Timer của RIP: Update = 30s | Invalid = 180s | Holddown = 180s | Flush = 240s. Chống lặp DV: Max hop 16, Split Horizon, Route Poisoning, Poison Reverse, Triggered Update, Holddown.",
      "wrongAnalysis": "10s/40s là Hello/Dead của OSPF; BW + Delay là metric của EIGRP.",
      "tip": "RIP = Hop 15 (16 đứt) | UDP 520 | Timers 30 / 180 / 180 / 240."
    }
  },
  {
    "id": "NEW-307",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Chống vòng lặp Distance Vector (RIP)",
    "prompt": "Quy tắc 'không bao giờ quảng bá thông tin một tuyến mạng ngược trở ra chính cổng mà Router vừa học được tuyến đó' được gọi là gì?",
    "options": [
      {
        "key": "a",
        "text": "Split Horizon"
      },
      {
        "key": "b",
        "text": "Route Poisoning"
      },
      {
        "key": "c",
        "text": "Triggered Update"
      },
      {
        "key": "d",
        "text": "Holddown Timer"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Tên tiếng Anh có nghĩa đen là 'chia đôi đường chân trời' — ngăn Router kể lại tin cũ cho chính người vừa kể cho mình!",
    "explanation": {
      "summary": "Split Horizon cấm quảng bá tuyến ngược ra chính cổng đã học để tránh vòng lặp định tuyến 2 chiều.",
      "detail": "Phân biệt nhanh: Route Poisoning = chủ động phát metric 16 khi đứt; Poison Reverse = xác nhận ngược lại metric 16; Triggered Update = báo ngay không chờ 30s; Holddown = cách ly 180s.",
      "wrongAnalysis": "Hay nhầm Split Horizon với Poison Reverse.",
      "tip": "Không báo ngược ra cổng đã học → Split Horizon!"
    }
  },
  {
    "id": "NEW-308",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "EIGRP & Thuật toán DUAL",
    "prompt": "Giao thức định tuyến nào dùng thuật toán DUAL (tính sẵn đường dự phòng Feasible Successor để hội tụ cực nhanh), dùng Metric mặc định là Băng thông + Độ trễ và duy trì 3 bảng (Neighbor, Topology, Routing)?",
    "options": [
      {
        "key": "a",
        "text": "EIGRP"
      },
      {
        "key": "b",
        "text": "RIPv2"
      },
      {
        "key": "c",
        "text": "OSPF"
      },
      {
        "key": "d",
        "text": "BGP-4"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Giao thức Advanced Distance Vector (Hybrid) nổi tiếng của Cisco với AD nội bộ = 90!",
    "explanation": {
      "summary": "EIGRP (AD = 90) dùng thuật toán DUAL (FD, RD, Successor, Feasible Successor), metric BW + Delay (K1 = K3 = 1) và 3 bảng.",
      "detail": "Nhờ tính sẵn Feasible Successor trong bảng Topology, khi đường chính (Successor) đứt, EIGRP chuyển sang đường dự phòng gần như tức thì.",
      "wrongAnalysis": "OSPF dùng Dijkstra (SPF) với Metric là Cost; RIP dùng số hop.",
      "tip": "DUAL + BW/Delay + AD 90 + Successor → EIGRP!"
    }
  },
  {
    "id": "NEW-309",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "OSPF Cost & Reference Bandwidth",
    "prompt": "Mặc định trong OSPF, Reference Bandwidth = 100 Mbps dẫn đến vấn đề gì với các cổng 100 Mbps, 1 Gbps và 10 Gbps, và khắc phục bằng lệnh nào?",
    "options": [
      {
        "key": "a",
        "text": "Cả 3 cổng đều bị làm tròn thành Cost = 1 (không phân biệt đường nhanh/chậm) → sửa bằng lệnh 'auto-cost reference-bandwidth 10000' trên mọi Router OSPF"
      },
      {
        "key": "b",
        "text": "Cổng 10 Gbps bị báo lỗi down → phải giảm tốc độ về 100 Mbps"
      },
      {
        "key": "c",
        "text": "Cổng 1 Gbps có Cost = 100 còn 100 Mbps có Cost = 1"
      },
      {
        "key": "d",
        "text": "Không ảnh hưởng vì OSPF chỉ tính theo số hop"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Công thức Cost = RefBW / BW cổng (làm tròn tối thiểu bằng 1). Chia 100 cho 100, 1000 và 10000 đều ra ≤ 1!",
    "explanation": {
      "summary": "Với RefBW mặc định 100 Mbps, mọi cổng ≥ 100 Mbps đều có Cost = 1 → phải chỉnh 'auto-cost reference-bandwidth 10000' (10 Gbps) trên TẤT CẢ Router OSPF.",
      "detail": "Sau khi chỉnh 10.000 Mbps: 10M → Cost 1000 | 100M → Cost 100 | 1G → Cost 10 | 10G → Cost 1.",
      "wrongAnalysis": "Nhớ phải chỉnh ĐỒNG BỘ trên mọi Router OSPF trong cùng vùng, nếu chỉnh lẻ 1 máy sẽ gây sai lệch định tuyến!",
      "tip": "OSPF Cost = RefBW / BW | Mặc định 100M = 1G = 10G = Cost 1!"
    }
  },
  {
    "id": "NEW-310",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "OSPF Router ID, DR/BDR & Passive",
    "prompt": "Phát biểu nào sau đây SAI khi nói về OSPF trên mạng Ethernet?",
    "options": [
      {
        "key": "a",
        "text": "Khi cắm thêm 1 Router mới có Interface Priority = 255 vào mạng, nó sẽ lập tức chiếm quyền DR của Router cũ"
      },
      {
        "key": "b",
        "text": "Thứ tự chọn Router ID: lệnh router-id → IP cao nhất cổng Loopback → IP cao nhất cổng vật lý đang up"
      },
      {
        "key": "c",
        "text": "OSPF Process ID chỉ có ý nghĩa cục bộ trên từng Router (khác Process ID vẫn làm láng giềng được)"
      },
      {
        "key": "d",
        "text": "Lệnh passive-interface tắt gửi gói Hello ra cổng LAN nhưng vẫn quảng bá mạng của cổng đó cho Router khác"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ đặc tính quan trọng nhất khi bầu DR/BDR trong OSPF: có 'chiếm quyền' (preemptive) hay KHÔNG chiếm quyền?",
    "explanation": {
      "summary": "OSPF DR/BDR KHÔNG chiếm quyền (non-preemptive) — đã có DR thì Router mới dù Priority = 255 cũng không giành được trừ khi DR cũ hỏng hoặc chạy 'clear ip ospf process'!",
      "detail": "Thứ tự bầu DR/BDR: Interface Priority (0–255, mặc định 1; 0 = không tham gia bầu) cao nhất → Router ID cao nhất. Các router DROTHER với nhau dừng ở trạng thái 2-Way.",
      "wrongAnalysis": "Cả 3 câu B, C, D đều là quy tắc ĐÚNG rất hay ra thi của OSPF!",
      "tip": "OSPF DR/BDR = Priority cao → RID cao | KHÔNG chiếm quyền | Hello 10s / Dead 40s!"
    }
  },
  {
    "id": "NEW-311",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Wildcard Mask OSPF",
    "prompt": "Để khai báo mạng 192.168.10.0/26 (Subnet Mask 255.255.255.192) vào OSPF, Wildcard Mask tương ứng là bao nhiêu?",
    "options": [
      {
        "key": "a",
        "text": "0.0.0.63"
      },
      {
        "key": "b",
        "text": "0.0.0.192"
      },
      {
        "key": "c",
        "text": "0.0.0.255"
      },
      {
        "key": "d",
        "text": "0.0.0.31"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Công thức 1 dòng: Wildcard = 255.255.255.255 − Subnet Mask (lấy 255 − 192 ở cụm 4)!",
    "explanation": {
      "summary": "Wildcard = 255.255.255.255 − 255.255.255.192 = 0.0.0.63.",
      "detail": "Trong Wildcard Mask: bit 0 = phải khớp chính xác, bit 1 = bỏ qua (ngược hoàn toàn với Subnet Mask).",
      "wrongAnalysis": "0.0.0.31 là của /27 (.224); 0.0.0.255 là của /24 (.0).",
      "tip": "Wildcard = 255.255.255.255 − Subnet Mask (cũng bằng Bước nhảy − 1 ở cụm chia)!"
    }
  },
  {
    "id": "NEW-312",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Bộ nhớ & CLI Router Cisco",
    "prompt": "Trên Router Cisco, tệp cấu hình đang chạy (running-config), cấu hình khởi động (startup-config) và hệ điều hành IOS lần lượt lưu ở 3 loại bộ nhớ nào?",
    "options": [
      {
        "key": "a",
        "text": "RAM | NVRAM | Flash"
      },
      {
        "key": "b",
        "text": "NVRAM | RAM | ROM"
      },
      {
        "key": "c",
        "text": "Flash | RAM | NVRAM"
      },
      {
        "key": "d",
        "text": "ROM | Flash | RAM"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cái gì tắt điện bị mất thì ở RAM; cái gì lưu cấu hình không mất ở NVRAM; còn cả hệ điều hành IOS nằm trong bộ nhớ Flash!",
    "explanation": {
      "summary": "RAM: running-config, bảng định tuyến, ARP (mất khi tắt điện) | NVRAM: startup-config (còn nguyên) | Flash: IOS | ROM: POST/ROMMON.",
      "detail": "Để lưu cấu hình khỏi mất khi khởi động lại: chạy lệnh 'copy running-config startup-config' (hoặc 'write memory').",
      "wrongAnalysis": "Hay nhầm giữa NVRAM (chứa startup-config) và Flash (chứa file hệ điều hành IOS).",
      "tip": "RAM = running | NVRAM = startup | Flash = IOS | ROM = POST."
    }
  },
  {
    "id": "NEW-313",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "VLAN & Cổng Access / Trunk",
    "prompt": "Sự khác biệt cốt lõi giữa cổng Access và cổng Trunk trên Switch Cisco là gì?",
    "options": [
      {
        "key": "a",
        "text": "Access thuộc 1 VLAN duy nhất (nối PC/máy in, frame không gắn tag); Trunk mang nhiều VLAN trên 1 dây (nối Switch–Switch/Router, gắn 4-byte tag 802.1Q trừ Native VLAN)"
      },
      {
        "key": "b",
        "text": "Access mang nhiều VLAN; Trunk chỉ mang duy nhất VLAN 1"
      },
      {
        "key": "c",
        "text": "Cổng Trunk không cần gắn tag 802.1Q cho bất kỳ VLAN nào"
      },
      {
        "key": "d",
        "text": "Các máy thuộc VLAN khác nhau trên cùng 1 Switch tự động ping thẳng được nhau không cần Router"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Access giống đường vào nhà riêng (1 VLAN); Trunk giống đường cao tốc chở chung xe của nhiều phòng ban nên phải dán biển số (tag 802.1Q)!",
    "explanation": {
      "summary": "Access = 1 VLAN, untagged; Trunk = nhiều VLAN, gắn tag 4 byte chuẩn IEEE 802.1Q (trừ Native VLAN). Mỗi VLAN là 1 miền Broadcast riêng.",
      "detail": "Để các VLAN khác nhau nói chuyện được với nhau, bắt buộc phải có thiết bị lớp 3 (Router hoặc Switch Layer 3).",
      "wrongAnalysis": "Chuẩn quốc tế là 802.1Q (dot1Q), thay thế hoàn toàn ISL độc quyền cũ của Cisco.",
      "tip": "Access = 1 VLAN (không tag) | Trunk = nhiều VLAN (4B tag 802.1Q)."
    }
  },
  {
    "id": "NEW-314",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Bẫy Allowed VLAN & Native VLAN",
    "prompt": "Một cổng Trunk đang cho phép VLAN 10 và 20 đi qua. Kỹ sư muốn THÊM VLAN 30 nên gõ 'switchport trunk allowed vlan 30'. Hậu quả gì xảy ra?",
    "options": [
      {
        "key": "a",
        "text": "Lệnh này GHI ĐÈ toàn bộ danh sách khiến VLAN 10 và 20 bị cắt mất mạng ngay (đúng phải thêm từ khóa 'add')"
      },
      {
        "key": "b",
        "text": "VLAN 30 được thêm vào bình thường cùng với VLAN 10 và 20"
      },
      {
        "key": "c",
        "text": "Switch tự động đổi Native VLAN sang VLAN 30"
      },
      {
        "key": "d",
        "text": "Không có thay đổi gì cho đến khi xóa file vlan.dat"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Thiếu từ khóa gì khi muốn thêm hoặc bớt VLAN trên danh sách Allowed VLAN của cổng Trunk?",
    "explanation": {
      "summary": "Thiếu từ khóa 'add' (hoặc 'remove') sẽ GHI ĐÈ sạch danh sách cũ — làm rớt mạng toàn bộ VLAN 10 và 20!",
      "detail": "Cú pháp đúng: 'switchport trunk allowed vlan add 30'. Ngoài ra nên đổi Native VLAN khỏi VLAN 1 (vd VLAN 99) đặt giống nhau 2 đầu và tắt DTP ('switchport nonegotiate') để chống VLAN hopping.",
      "wrongAnalysis": "Đây là lỗi thực tế cực kỳ nguy hiểm và rất hay ra câu hỏi trắc nghiệm!",
      "tip": "Sửa Allowed VLAN → LUÔN nhớ từ khóa 'add' hoặc 'remove'!"
    }
  },
  {
    "id": "NEW-315",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Inter-VLAN Routing (ROAS & MLS)",
    "prompt": "So sánh cấu hình Router-on-a-Stick (ROAS) và Switch Layer 3 (MLS với SVI), yêu cầu BẮT BUỘC nào sau đây ĐÚNG?",
    "options": [
      {
        "key": "a",
        "text": "ROAS: cổng vật lý chỉ 'no shutdown' (gán encapsulation dot1Q & IP trên subinterface g0/0.10) | MLS: bắt buộc bật 'ip routing' và tạo sẵn các VLAN trước khi tạo SVI"
      },
      {
        "key": "b",
        "text": "ROAS: gán IP trực tiếp lên cổng vật lý g0/0 | MLS: không cần bật 'ip routing'"
      },
      {
        "key": "c",
        "text": "ROAS dùng nhiều dây vật lý cho từng VLAN | MLS chỉ định tuyến được VLAN 1"
      },
      {
        "key": "d",
        "text": "Cả ROAS và MLS đều không cần cấu hình cổng Trunk"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "ROAS dùng subinterface (g0/0.10) còn cổng vật lý chỉ bật lên; Switch L3 (MLS) muốn định tuyến phải bật lệnh 2 từ gì?",
    "explanation": {
      "summary": "ROAS: cổng vật lý 'no shutdown' (không gán IP), cấu hình 'encapsulation dot1Q <id>' + IP trên subinterface. MLS: bắt buộc 'ip routing' + tạo VLAN + tạo 'interface vlan <id>'.",
      "detail": "Nếu quên tạo VLAN trên MLS thì cổng ảo SVI (interface vlan <id>) sẽ ở trạng thái down/down.",
      "wrongAnalysis": "Định tuyến Legacy (cũ) mới cần mỗi VLAN 1 dây nối vào 1 cổng vật lý riêng trên Router.",
      "tip": "ROAS = 1 dây Trunk + subinterface dot1Q | MLS = 'ip routing' + tạo VLAN + SVI!"
    }
  },
  {
    "id": "NEW-316",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Vòng lặp tầng 2 & STP",
    "prompt": "Vì sao vòng lặp (loop) ở Tầng 2 giữa các Switch có thể làm tê liệt toàn mạng chỉ trong vài giây, gây ra 3 hậu quả gì?",
    "options": [
      {
        "key": "a",
        "text": "Vì Frame Ethernet KHÔNG CÓ trường TTL → gây Broadcast storm (bão quảng bá), nhân bản frame và bảng MAC không ổn định (MAC flapping)"
      },
      {
        "key": "b",
        "text": "Vì Router không có bảng định tuyến → gây tràn bộ nhớ NVRAM"
      },
      {
        "key": "c",
        "text": "Vì gói IP không có TTL → gây lỗi DHCP Starvation"
      },
      {
        "key": "d",
        "text": "Vì Switch không hỗ trợ cáp thẳng"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Khác với gói IP (Tầng 3) có trường giảm dần về 0 để tự hủy, Frame Ethernet (Tầng 2) thiếu mất trường gì?",
    "explanation": {
      "summary": "Frame Ethernet không có TTL nên chạy vòng tròn vô tận → gây 3 hậu quả: Broadcast storm, Nhiều bản sao frame, MAC flapping.",
      "detail": "STP (IEEE 802.1D) giải quyết bằng cách trao đổi BPDU mỗi 2 giây và chặn logic các cổng dự phòng; khi dây chính đứt thì tự mở lại.",
      "wrongAnalysis": "Gói IP tầng 3 CÓ trường TTL (Time To Live), chỉ Frame Ethernet tầng 2 mới KHÔNG có TTL!",
      "tip": "Ethernet không TTL → Loop → 3 hậu quả: Bão Broadcast + Nhân bản frame + MAC flapping."
    }
  },
  {
    "id": "NEW-317",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "STP Bridge ID & Extended System ID",
    "prompt": "Trên Switch Cisco chạy PVST+ mặc định (Bridge Priority = 32768), giá trị Priority hiển thị cho VLAN 10 là bao nhiêu, và bước nhảy hợp lệ khi chỉnh tay Priority là mấy?",
    "options": [
      {
        "key": "a",
        "text": "32778 (32768 + 10) | Bước nhảy 4096"
      },
      {
        "key": "b",
        "text": "32768 | Bước nhảy 100"
      },
      {
        "key": "c",
        "text": "32758 (32768 − 10) | Bước nhảy 1024"
      },
      {
        "key": "d",
        "text": "24576 | Bước nhảy 256"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Bridge ID gồm 4 bit Priority (bước nhảy 4096) + 12 bit Extended System ID (= đúng số VLAN) + 48 bit MAC!",
    "explanation": {
      "summary": "Priority hiển thị = 32768 + VLAN ID (10) = 32778; bước nhảy Priority là 4096 (0 đến 61440).",
      "detail": "Lệnh chỉnh nhanh: 'spanning-tree vlan 10 root primary' đặt Priority → 24576 (+10 = 24586); 'root secondary' → 28672 (+10 = 28682).",
      "wrongAnalysis": "Hay nhầm bước nhảy là 1000 hoặc quên cộng thêm số VLAN ID.",
      "tip": "STP BID hiển thị = Priority (bội 4096, mặc định 32768) + VLAN ID!"
    }
  },
  {
    "id": "NEW-318",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "3 bước xây dựng cây STP ⭐",
    "prompt": "Trong 3 bước xây dựng cây STP (Bầu Root Bridge → Chọn Root Port → Chọn Designated Port), quy tắc so sánh chung và trạng thái mọi cổng trên Root Bridge là gì?",
    "options": [
      {
        "key": "a",
        "text": "Mọi tiêu chí đều NHỎ HƠN THẮNG (Root Path Cost → Sender BID → Sender Port ID) | Mọi cổng trên Root Bridge đều là Designated Port (Forwarding)"
      },
      {
        "key": "b",
        "text": "Mọi tiêu chí đều LỚN HƠN THẮNG | Mọi cổng trên Root Bridge đều là Root Port"
      },
      {
        "key": "c",
        "text": "Switch có địa chỉ MAC lớn nhất làm Root Bridge | Root Bridge không có cổng Designated"
      },
      {
        "key": "d",
        "text": "Chỉ xét băng thông cổng, không bao giờ xét Bridge ID hay Port ID"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ngược với OSPF DR (lớn thắng), trong STP mọi thông số từ BID, Cost đến Port ID đều chọn số NHỎ HƠN! Root Bridge không có Root Port.",
    "explanation": {
      "summary": "STP: NHỎ HƠN THẮNG (Root Path Cost → Sender BID → Sender Port ID). Toàn bộ cổng trên Root Bridge đều là Designated Port (FWD).",
      "detail": "Mỗi Switch KHÔNG phải Root chọn đúng 1 Root Port (RP); mỗi dây nối chọn 1 Designated Port (DP); các cổng còn lại bị chặn (Blocking/Alternate). Bảng Cost IEEE 1998: 10M=100, 100M=19, 1G=4, 10G=2.",
      "wrongAnalysis": "Rất hay nhầm lẫn giữa OSPF (lớn thắng) và STP (nhỏ thắng), hoặc nhầm Root Bridge có Root Port!",
      "tip": "STP = NHỎ HƠN THẮNG | Cost 1998: 10M=100, 100M=19, 1G=4, 10G=2!"
    }
  },
  {
    "id": "NEW-319",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "STP (802.1D) vs RSTP (802.1w)",
    "prompt": "So sánh trạng thái cổng và thời gian hội tụ của STP truyền thống (802.1D) với RSTP (802.1w):",
    "options": [
      {
        "key": "a",
        "text": "STP: 5 trạng thái (Blocking, Listening, Learning, Forwarding, Disabled — chậm 30–50s) | RSTP: 3 trạng thái (Discarding, Learning, Forwarding — nhanh <1 đến vài giây, mất 3 BPDU = 6s)"
      },
      {
        "key": "b",
        "text": "STP: 3 trạng thái (nhanh 2 giây) | RSTP: 5 trạng thái (chậm 50 giây)"
      },
      {
        "key": "c",
        "text": "Cả STP và RSTP đều có 5 trạng thái và hội tụ mất 30 giây"
      },
      {
        "key": "d",
        "text": "RSTP bỏ hoàn toàn việc gửi bản tin BPDU"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "RSTP gộp 3 trạng thái đầu không học MAC (Disabled + Blocking + Listening) thành 1 trạng thái duy nhất là Discarding!",
    "explanation": {
      "summary": "STP (802.1D) = 5 trạng thái (Max Age 20s + Listening 15s + Learning 15s = 30–50s); RSTP (802.1w) = 3 trạng thái (Discarding, Learning, Forwarding — <1–vài giây, mất 3 BPDU = 6s).",
      "detail": "RSTP nhanh nhờ: cổng Alternate tính sẵn thay ngay cho RP, bắt tay proposal/agreement, và Edge Port (nối PC chuyển thẳng Forwarding như PortFast).",
      "wrongAnalysis": "Chỉ trạng thái Learning (học MAC, chưa chuyển dữ liệu) và Forwarding (học MAC + chuyển dữ liệu) mới học địa chỉ MAC!",
      "tip": "STP 802.1D = 5 trạng thái (30–50s) | RSTP 802.1w = 3 trạng thái (<1s, 6s)!"
    }
  },
  {
    "id": "NEW-320",
    "chapter": "3",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Các biến thể STP & Chuẩn IEEE",
    "prompt": "Ghép ĐÚNG biến thể STP với chuẩn và đặc điểm tương ứng: Rapid PVST+ (Cisco) và MSTP (802.1s):",
    "options": [
      {
        "key": "a",
        "text": "Rapid PVST+: mỗi VLAN 1 cây riêng, hội tụ nhanh (phổ biến nhất trên Cisco) | MSTP (802.1s): nhóm nhiều VLAN vào 1 instance, nhanh (mạng lớn nhiều hãng)"
      },
      {
        "key": "b",
        "text": "Rapid PVST+: 1 cây chung mọi VLAN, chậm | MSTP: chỉ chạy trên thiết bị Cisco"
      },
      {
        "key": "c",
        "text": "Rapid PVST+: chạy ở tầng 3 thay OSPF | MSTP: thay thế hoàn toàn VLAN 802.1Q"
      },
      {
        "key": "d",
        "text": "Cả hai đều chỉ chạy được với tối đa 1 VLAN duy nhất"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "PVST = Per-VLAN (mỗi VLAN 1 cây); MSTP = Multiple Spanning Tree (gom nhiều VLAN vào 1 instance để đỡ tốn CPU mạng lớn)!",
    "explanation": {
      "summary": "Rapid PVST+ = mỗi VLAN 1 cây, nhanh (Cisco); MSTP (802.1s) = gom nhiều VLAN vào 1 instance, nhanh, chuẩn mở nhiều hãng.",
      "detail": "Ngoài ra: STP (802.1D) = 1 cây, chậm; PVSTP+ = mỗi VLAN 1 cây, chậm; RSTP (802.1w) = 1 cây, nhanh. Các công nghệ giảm phụ thuộc STP: EtherChannel, Switch Stack/MLAG/vPC, Routed Access L3, Spine-Leaf.",
      "wrongAnalysis": "Nhớ chuẩn IEEE: 802.1D (STP), 802.1w (RSTP), 802.1s (MSTP), 802.1Q (VLAN Tag).",
      "tip": "D = cổ điển | w = nhanh (RSTP) | s = gom nhóm nhiều VLAN (MSTP)."
    }
  },
  {
    "id": "NEW-401",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Chuỗi dịch vụ & Socket",
    "prompt": "Khi bật laptop mới cắm vào mạng và truy cập www.google.com, thứ tự 3 dịch vụ chạy nối tiếp và định nghĩa của Socket là:",
    "options": [
      {
        "key": "a",
        "text": "DHCP → DNS → HTTP/HTTPS | Socket = Địa chỉ IP + Số hiệu cổng (Port)"
      },
      {
        "key": "b",
        "text": "DNS → DHCP → HTTP/HTTPS | Socket = Địa chỉ MAC + Địa chỉ IP"
      },
      {
        "key": "c",
        "text": "HTTP → DNS → DHCP | Socket = Subnet Mask + Gateway"
      },
      {
        "key": "d",
        "text": "DHCP → FTP → HTTP | Socket = Tên miền + Protocol"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Phải xin IP trước → đổi tên miền thành IP → tải trang web. Socket giống 'Địa chỉ tòa nhà + Số phòng'.",
    "explanation": {
      "summary": "Thứ tự chuẩn: DHCP → DNS → HTTP/HTTPS; Socket = IP + Port.",
      "detail": "DHCP cấp IP + Mask + Gateway + DNS Server; DNS đổi tên miền ra IP đích; trình duyệt mở kết nối HTTP/HTTPS tải nội dung.",
      "wrongAnalysis": "Không thể chạy DNS trước DHCP vì máy chưa có IP và chưa biết địa chỉ DNS Server!",
      "tip": "Vào web = DHCP → DNS → HTTP/HTTPS | Socket = IP + Port."
    }
  },
  {
    "id": "NEW-402",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "3 dải số hiệu cổng (Port)",
    "prompt": "Số hiệu cổng (Port) dài 16 bit (0–65535). Ba dải cổng Well-known, Registered và Dynamic lần lượt là:",
    "options": [
      {
        "key": "a",
        "text": "0–1023 | 1024–49151 | 49152–65535"
      },
      {
        "key": "b",
        "text": "1–255 | 256–1024 | 1025–65535"
      },
      {
        "key": "c",
        "text": "0–511 | 512–4095 | 4096–65535"
      },
      {
        "key": "d",
        "text": "0–1000 | 1001–50000 | 50001–65535"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cổng phổ biến dừng ở 2¹⁰ − 1 = 1023; cổng động bắt đầu từ 49152 đến 65535.",
    "explanation": {
      "summary": "Well-known: 0–1023 (IANA quy định) | Registered: 1024–49151 | Dynamic: 49152–65535 (Client dùng tạm).",
      "detail": "Các dịch vụ phổ biến như HTTP (80), HTTPS (443), DNS (53), DHCP (67/68), SSH (22) đều nằm trong dải Well-known 0–1023.",
      "wrongAnalysis": "Mốc đầu tiên là 1023 (không phải 1000 hay 1024).",
      "tip": "0–1023 (VIP) | 1024–49151 (Đăng ký) | 49152–65535 (Tạm)."
    }
  },
  {
    "id": "NEW-403",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Cổng DHCP & Quy trình DORA",
    "prompt": "DHCP sử dụng cổng tầng 4 nào, và 2 bước nào trong DORA (Discover → Offer → Request → Ack) do Client gửi bằng BROADCAST?",
    "options": [
      {
        "key": "a",
        "text": "UDP 67 (Server) / UDP 68 (Client) | Bước 1 (Discover) và Bước 3 (Request)"
      },
      {
        "key": "b",
        "text": "TCP 67 (Server) / TCP 68 (Client) | Chỉ duy nhất Bước 1 (Discover)"
      },
      {
        "key": "c",
        "text": "UDP 68 (Server) / UDP 67 (Client) | Bước 2 (Offer) và Bước 4 (Ack)"
      },
      {
        "key": "d",
        "text": "UDP 53 (Server) / UDP 68 (Client) | Cả 4 bước đều là Unicast"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DHCP dùng UDP (Server số nhỏ 67, Client 68). Nhớ mẹo DORA: Bước LẺ do Client hét Broadcast, bước CHẴN do Server trả lời!",
    "explanation": {
      "summary": "DHCP chạy UDP 67 (Server) / UDP 68 (Client); Bước 1 (DHCPDISCOVER) và Bước 3 (DHCPREQUEST) đều là Broadcast.",
      "detail": "Bước 3 phải Broadcast để thông báo cho các DHCP Server khác (nếu có nhiều server cùng Offer) biết mình đã chọn ai mà thu hồi IP đề nghị lại.",
      "wrongAnalysis": "Hai bẫy hay sai nhất: tưởng DHCP chạy TCP, và tưởng chỉ bước 1 mới là Broadcast.",
      "tip": "UDP 67 (Server) / 68 (Client) | DORA: Lẻ (1,3) = Broadcast, Chẵn (2,4) = Server."
    }
  },
  {
    "id": "NEW-404",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Scope, Exclusion & Reservation",
    "prompt": "Trên DHCP Server: (1) bỏ dải .1–.20 khỏi kho để tự gõ tay IP tĩnh cho Server; (2) khóa cố định .50 trên DHCP gắn với địa chỉ MAC của Máy in. Hai mục đó lần lượt là:",
    "options": [
      {
        "key": "a",
        "text": "Exclusion (Loại trừ) và Reservation (Đặt chỗ)"
      },
      {
        "key": "b",
        "text": "Reservation (Đặt chỗ) và Exclusion (Loại trừ)"
      },
      {
        "key": "c",
        "text": "Scope và Lease time"
      },
      {
        "key": "d",
        "text": "DHCP Snooping và Relay Agent"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gạch bỏ khỏi kho để tự gõ tay = Loại trừ; cấp tự động nhưng khóa chết 1 IP ↔ 1 MAC = Đặt chỗ!",
    "explanation": {
      "summary": "Exclusion = loại trừ IP khỏi kho để tự đặt tĩnh bằng tay; Reservation = khóa cố định 1 IP theo đúng 1 địa chỉ MAC trên DHCP.",
      "detail": "Scope là toàn bộ dải IP khai báo cho thuê; Lease là thời gian thuê (mặc định Windows Server là 8 ngày).",
      "wrongAnalysis": "Rất hay đảo nhầm giữa Exclusion và Reservation.",
      "tip": "Gõ tay tĩnh → Exclusion | Cấp qua DHCP khóa theo MAC → Reservation!"
    }
  },
  {
    "id": "NEW-405",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Gia hạn Lease (T1 & T2)",
    "prompt": "Khi thời gian thuê IP (Lease) đạt mốc T1 = 50% và T2 = 87,5%, Client gửi yêu cầu gia hạn DHCPREQUEST theo hình thức nào lần lượt?",
    "options": [
      {
        "key": "a",
        "text": "T1 (50%): Unicast tới đúng Server cũ | T2 (87,5%): Broadcast tới bất kỳ DHCP Server nào"
      },
      {
        "key": "b",
        "text": "T1 (50%): Broadcast | T2 (87,5%): Unicast"
      },
      {
        "key": "c",
        "text": "Cả T1 và T2 đều gửi Unicast"
      },
      {
        "key": "d",
        "text": "Hết 100% mới gửi yêu cầu gia hạn lần đầu"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mới hết nửa giờ (50%) thì nhắn riêng cho chủ cũ; sắp hết giờ (87,5%) mà chủ cũ im lặng thì hét to gọi cả làng!",
    "explanation": {
      "summary": "T1 (50% lease) → Unicast hỏi Server cũ; T2 (87,5% lease) → Broadcast gọi bất kỳ DHCP Server nào; hết hạn → mất IP (APIPA nếu không có DHCP).",
      "detail": "Lệnh Windows: ipconfig /release (gửi DHCPRELEASE trả IP), ipconfig /renew (xin IP mới), ipconfig /all (xem đủ thông số).",
      "wrongAnalysis": "Hay nhầm đảo ngược T1 là Broadcast, T2 là Unicast.",
      "tip": "50% (T1) = Nhắn riêng (Unicast) | 87,5% (T2) = Hét to (Broadcast)!"
    }
  },
  {
    "id": "NEW-406",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "DHCP Relay Agent & Bảo mật",
    "prompt": "DHCP Server nằm ở LAN A, còn máy trạm nằm ở LAN B qua 1 Router. Để máy ở LAN B xin được IP (vì Broadcast bị Router chặn), cần gõ lệnh nào trên cổng Router; và chặn DHCP giả bằng gì trên Switch?",
    "options": [
      {
        "key": "a",
        "text": "ip helper-address <IP DHCP Server> | Chặn DHCP giả bằng DHCP Snooping + Port Security"
      },
      {
        "key": "b",
        "text": "ip routing | Chặn DHCP giả bằng DNSSEC"
      },
      {
        "key": "c",
        "text": "switchport mode trunk | Chặn DHCP giả bằng WAF"
      },
      {
        "key": "d",
        "text": "ipconfig /renew | Chặn DHCP giả bằng SYN cookies"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Lệnh biến Router thành 'anh bưu tá' chuyển Broadcast sang Unicast bắt đầu bằng 'ip helper-...'; chặn Rogue DHCP là 'DHCP S...'.",
    "explanation": {
      "summary": "Lệnh 'ip helper-address' (DHCP Relay Agent) chuyển DHCP Broadcast thành Unicast gửi sang DHCP Server khác mạng; Switch dùng DHCP Snooping + Port Security chống Rogue DHCP & Starvation.",
      "detail": "DHCP Snooping đánh dấu cổng nối DHCP thật là Trusted, chặn Offer/Ack từ mọi cổng Untrusted.",
      "wrongAnalysis": "Không nhầm ip helper-address (DHCP Relay) với ip routing (bật định tuyến trên MLS).",
      "tip": "DHCP khác LAN → ip helper-address | Chống DHCP giả → DHCP Snooping!"
    }
  },
  {
    "id": "NEW-407",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "DNS Cổng 53 (UDP vs TCP)",
    "prompt": "Dịch vụ DNS dùng cổng 53 trên cả UDP và TCP. Khi nào DNS sử dụng TCP 53 thay vì UDP 53?",
    "options": [
      {
        "key": "a",
        "text": "Khi truyền vùng (Zone Transfer) giữa Primary–Secondary DNS hoặc khi gói trả lời quá lớn"
      },
      {
        "key": "b",
        "text": "Khi trình duyệt tra IP trang web thông thường"
      },
      {
        "key": "c",
        "text": "Khi xóa bộ nhớ đệm DNS trên Windows"
      },
      {
        "key": "d",
        "text": "DNS chỉ chạy duy nhất UDP, không dùng TCP"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Truy vấn thường cần nhanh nên dùng UDP 53; còn đồng bộ toàn bộ cơ sở dữ liệu tên miền giữa máy chủ chính–phụ cần tin cậy nên dùng TCP 53!",
    "explanation": {
      "summary": "UDP 53 dùng cho truy vấn tên miền thông thường; TCP 53 dùng cho truyền vùng (Zone Transfer) hoặc gói trả lời vượt kích thước chuẩn.",
      "detail": "Ngoài ra để mã hóa truy vấn DNS còn có DoT (TCP 853) và DoH (HTTPS 443).",
      "wrongAnalysis": "Câu bẫy rất phổ biến: nhiều người học vẹt 'DNS = UDP 53' nên bỏ sót TCP 53 cho Zone Transfer.",
      "tip": "DNS: Truy vấn thường = UDP 53 | Zone Transfer / gói lớn = TCP 53!"
    }
  },
  {
    "id": "NEW-408",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Cây DNS & 4 bước tìm IP",
    "prompt": "Hệ thống DNS toàn cầu có bao nhiêu cụm Root Server, đọc tên miền theo chiều nào, và thứ tự 4 nơi máy tính kiểm tra để phân giải tên miền là gì?",
    "options": [
      {
        "key": "a",
        "text": "13 cụm Root (A–M), đọc từ PHẢI → TRÁI | Cache trình duyệt → Cache HĐH → Tệp hosts → DNS Resolver"
      },
      {
        "key": "b",
        "text": "7 cụm Root (A–G), đọc từ TRÁI → PHẢI | DNS Resolver → Tệp hosts → Cache trình duyệt"
      },
      {
        "key": "c",
        "text": "13 cụm Root (A–M), đọc từ TRÁI → PHẢI | Tệp hosts → DNS Resolver → Cache HĐH"
      },
      {
        "key": "d",
        "text": "Chỉ có 1 Root Server duy nhất | Cache HĐH → Root Server → Tệp hosts"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Tìm trong máy mình trước (Cache → tệp hosts) rồi mới ra ngoài hỏi Resolver; tên miền đi từ dấu chấm gốc bên phải vào!",
    "explanation": {
      "summary": "13 cụm Root Server (A–M), đọc từ PHẢI → TRÁI; 4 bước tìm IP: Cache trình duyệt → Cache HĐH → Tệp hosts (etc\\hosts) → DNS Resolver.",
      "detail": "Trong www.truong.edu.vn.: '.' là Root, 'vn' là ccTLD (quốc gia; chung là gTLD như .com/.org/.net).",
      "wrongAnalysis": "Tệp hosts được kiểm tra TRƯỚC khi gửi truy vấn ra DNS Resolver bên ngoài.",
      "tip": "13 Root (A–M) | Đọc PHẢI → TRÁI | Cache trình duyệt → Cache HĐH → hosts → Resolver."
    }
  },
  {
    "id": "NEW-409",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "DNS Đệ quy vs Lặp",
    "prompt": "Phân biệt ĐÚNG giữa truy vấn Đệ quy (Recursive) và truy vấn Lặp (Iterative) trong DNS:",
    "options": [
      {
        "key": "a",
        "text": "Đệ quy: Client ↔ Resolver (Resolver hỏi hộ đến khi có IP cuối) | Lặp: Resolver ↔ Root / TLD / Authoritative (server chỉ trỏ sang cấp tiếp theo)"
      },
      {
        "key": "b",
        "text": "Đệ quy: Resolver ↔ Root | Lặp: Client ↔ Resolver"
      },
      {
        "key": "c",
        "text": "Cả hai đều bắt Client tự đi hỏi lần lượt Root, TLD và Authoritative"
      },
      {
        "key": "d",
        "text": "Truy vấn lặp chỉ dùng để phân giải ngược PTR"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ai là người nhận việc 'đi hỏi hộ từ A→Z' cho máy tính của bạn? Còn Root/TLD chỉ 'chỉ đường' thôi!",
    "explanation": {
      "summary": "Đệ quy (Recursive): Client ↔ Resolver (hỏi hộ toàn bộ); Lặp (Iterative): Resolver ↔ Root/TLD/Authoritative (chỉ trỏ server kế tiếp).",
      "detail": "Nhờ cơ chế Caching của Resolver (như DNS ISP, 8.8.8.8, 1.1.1.1), các truy vấn lặp lại được trả lời cực nhanh mà không cần hỏi lại Root.",
      "wrongAnalysis": "Rất hay đảo nhầm Đệ quy và Lặp.",
      "tip": "Client giao trọn Resolver = Đệ quy | Resolver đi hỏi từng ông = Lặp!"
    }
  },
  {
    "id": "NEW-410",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "8 loại bản ghi DNS ⭐",
    "prompt": "Bốn bản ghi DNS dùng cho: 'Tên → IPv6', 'IP → Tên (phân giải ngược)', 'Bí danh tên miền' và 'Thông tin quản trị đầu zone' lần lượt là:",
    "options": [
      {
        "key": "a",
        "text": "AAAA | PTR | CNAME | SOA"
      },
      {
        "key": "b",
        "text": "A | CNAME | PTR | NS"
      },
      {
        "key": "c",
        "text": "AAAA | MX | TXT | SOA"
      },
      {
        "key": "d",
        "text": "PTR | AAAA | NS | CNAME"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "IPv6 dài gấp 4 lần IPv4 nên dùng 4 chữ A; phân giải ngược = PTR; bí danh = CNAME; đầu zone = SOA!",
    "explanation": {
      "summary": "AAAA (IPv6) | PTR (ngược IP→Tên) | CNAME (bí danh) | SOA (Start of Authority — bản ghi đầu tiên mỗi zone).",
      "detail": "4 bản ghi còn lại: A (Tên → IPv4), MX (Mail Server), NS (DNS Server có thẩm quyền), TXT (SPF/DKIM/xác minh).",
      "wrongAnalysis": "Hay nhầm A (IPv4) với AAAA (IPv6) hoặc nhầm CNAME với PTR.",
      "tip": "A=v4 | AAAA=v6 | PTR=ngược | CNAME=bí danh | MX=mail | NS=DNS | SOA=đầu zone | TXT=SPF/DKIM."
    }
  },
  {
    "id": "NEW-411",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Bản ghi MX, Bảo mật & Lệnh DNS",
    "prompt": "Tên miền có 2 bản ghi MX với độ ưu tiên 10 và 20 thì máy chủ nào nhận thư trước; chống đầu độc DNS bằng gì; và xóa cache DNS trên Windows bằng lệnh nào?",
    "options": [
      {
        "key": "a",
        "text": "Ưu tiên 10 chạy trước | Chống bằng DNSSEC (+ DoH/DoT) | Lệnh: ipconfig /flushdns"
      },
      {
        "key": "b",
        "text": "Ưu tiên 20 chạy trước | Chống bằng DHCP Snooping | Lệnh: ipconfig /release"
      },
      {
        "key": "c",
        "text": "Ưu tiên 10 chạy trước | Chống bằng SYN cookies | Lệnh: ipconfig /displaydns"
      },
      {
        "key": "d",
        "text": "Cả hai chạy song song | Chống bằng WAF | Lệnh: gpupdate /force"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Trong MX số ưu tiên NHỎ hơn chạy trước! Ký số bản ghi DNS là DNSSEC; lệnh 'xả' cache là /flushdns.",
    "explanation": {
      "summary": "MX số NHỎ ưu tiên trước (10 trước 20) | Chống DNS Spoofing: DNSSEC (ký số) + DoH/DoT (mã hóa) | Xóa cache: ipconfig /flushdns.",
      "detail": "Xem cache DNS dùng 'ipconfig /displaydns'; tra bản ghi MX dùng 'nslookup -type=mx gmail.com'.",
      "wrongAnalysis": "Bẫy rất hay sai: thấy 20 > 10 nên chọn 20 ưu tiên trước — trong MX số càng nhỏ ưu tiên càng cao!",
      "tip": "MX = số nhỏ thắng | Bảo mật = DNSSEC | Xóa cache = /flushdns."
    }
  },
  {
    "id": "NEW-412",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Web: HTTP vs HTTPS & Phương thức",
    "prompt": "Cổng của HTTP / HTTPS và sự khác nhau giữa phương thức GET, POST và HEAD là gì?",
    "options": [
      {
        "key": "a",
        "text": "HTTP: TCP 80 (dạng rõ) / HTTPS: TCP 443 (TLS + CA) | GET (tham số URL), POST (dữ liệu trong body), HEAD (chỉ lấy header, không lấy nội dung)"
      },
      {
        "key": "b",
        "text": "HTTP: UDP 80 / HTTPS: UDP 443 | HEAD dùng để xóa tài nguyên trên Server"
      },
      {
        "key": "c",
        "text": "HTTP: TCP 443 / HTTPS: TCP 80 | POST gửi mật khẩu công khai trên URL"
      },
      {
        "key": "d",
        "text": "HTTP: TCP 21 / HTTPS: TCP 22 | GET chỉ lấy header"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "HTTP 80, HTTPS 443 (TCP). Phương thức HEAD đúng như tên tiếng Anh = chỉ lấy phần 'đầu' (Header)!",
    "explanation": {
      "summary": "HTTP = TCP 80, HTTPS = TCP 443 (TLS + CA); GET lấy dữ liệu (tham số trên URL), POST gửi dữ liệu trong body, HEAD chỉ lấy header.",
      "detail": "Web Server phổ biến: Apache, Nginx, Microsoft IIS. Ngoài ra còn PUT/PATCH (cập nhật) và DELETE (xóa).",
      "wrongAnalysis": "Không nhầm GET với POST khi gửi form nhạy cảm (POST đặt trong body thay vì phơi trên URL).",
      "tip": "HTTP 80 / HTTPS 443 | HEAD = chỉ lấy Header!"
    }
  },
  {
    "id": "NEW-413",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Cấu trúc URL (Bẫy Fragment)",
    "prompt": "Trong địa chỉ URL https://www.truong.edu.vn:443/tuyensinh/index.html?nam=2026#lich, thành phần NÀO chỉ xử lý tại trình duyệt và KHÔNG BAO GIỜ gửi lên Web Server?",
    "options": [
      {
        "key": "a",
        "text": "Fragment (#lich)"
      },
      {
        "key": "b",
        "text": "Query (?nam=2026)"
      },
      {
        "key": "c",
        "text": "Path (/tuyensinh/index.html)"
      },
      {
        "key": "d",
        "text": "Port (:443)"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Phần nằm sau dấu # chỉ dùng để cuộn trang web tới đúng đề mục ngay trên máy người dùng!",
    "explanation": {
      "summary": "Fragment (#lich) chỉ định vị trí cuộn trong trang tại trình duyệt, KHÔNG gửi trong HTTP Request lên Web Server.",
      "detail": "6 thành phần URL: Scheme (https) | Host (www.truong.edu.vn) | Port (443) | Path (/tuyensinh/index.html) | Query (?nam=2026) | Fragment (#lich).",
      "wrongAnalysis": "Query (?nam=2026) và Path đều ĐƯỢC gửi lên Web Server; chỉ Fragment (#...) là không gửi.",
      "tip": "Thấy dấu # trong URL = Fragment → KHÔNG gửi lên Server!"
    }
  },
  {
    "id": "NEW-414",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "5 nhóm mã trạng thái HTTP",
    "prompt": "Ghép ĐÚNG 5 nhóm mã trạng thái HTTP (1xx, 2xx, 3xx, 4xx, 5xx) với ý nghĩa tương ứng:",
    "options": [
      {
        "key": "a",
        "text": "1xx: Thông tin | 2xx: Thành công | 3xx: Chuyển hướng | 4xx: Lỗi Client | 5xx: Lỗi Server"
      },
      {
        "key": "b",
        "text": "1xx: Thành công | 2xx: Chuyển hướng | 3xx: Thông tin | 4xx: Lỗi Server | 5xx: Lỗi Client"
      },
      {
        "key": "c",
        "text": "2xx: Lỗi Client | 3xx: Thành công | 4xx: Chuyển hướng | 5xx: Thông tin"
      },
      {
        "key": "d",
        "text": "Cả 4xx và 5xx đều là lỗi phía trình duyệt Client"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ các mã quen thuộc: 200 OK, 301/302 Redirect, 404 Not Found (Client), 500 Internal Server Error (Server)!",
    "explanation": {
      "summary": "1xx Thông tin • 2xx Thành công (200, 201) • 3xx Chuyển hướng (301, 302, 304) • 4xx Lỗi Client (400, 401, 403, 404) • 5xx Lỗi Server (500, 502, 503).",
      "detail": "401 Unauthorized (chưa xác thực), 403 Forbidden (bị cấm quyền), 404 Not Found (không thấy trang); 502 Bad Gateway, 503 Service Unavailable.",
      "wrongAnalysis": "Hay nhầm giữa 4xx (Client) và 5xx (Server).",
      "tip": "2=OK | 3=Chuyển hướng | 4=Lỗi Khách (Client) | 5=Lỗi Chủ (Server)."
    }
  },
  {
    "id": "NEW-415",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "FTP 2 kết nối TCP",
    "prompt": "Giao thức FTP truyền thống dùng 2 kết nối TCP riêng biệt là cổng 21 và cổng 20. Vai trò của mỗi cổng là gì?",
    "options": [
      {
        "key": "a",
        "text": "Cổng 21: Điều khiển (Control, tồn tại suốt phiên) | Cổng 20: Dữ liệu (Data — ở chế độ Active, mở–đóng theo từng lần truyền tệp)"
      },
      {
        "key": "b",
        "text": "Cổng 21: Truyền dữ liệu tệp | Cổng 20: Gửi lệnh điều khiển"
      },
      {
        "key": "c",
        "text": "Cổng 21: Tải xuống (GET) | Cổng 20: Tải lên (PUT)"
      },
      {
        "key": "d",
        "text": "Cổng 21: Mã hóa mật khẩu | Cổng 20: Gửi dạng rõ"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Số lớn hơn (21) giữ kênh nói chuyện điều khiển suốt phiên; số 20 mở ra để chở hàng (Data) ở chế độ Active!",
    "explanation": {
      "summary": "TCP 21 = Control (USER, PASS, LIST suốt phiên); TCP 20 = Data (mở khi truyền tệp/danh sách thư mục ở chế độ Active).",
      "detail": "FTP truyền tài khoản, mật khẩu và nội dung tệp hoàn toàn dạng rõ (plaintext), dễ bị nghe lén.",
      "wrongAnalysis": "Rất hay đảo nhầm cổng 21 thành Data và 20 thành Control.",
      "tip": "FTP: 21 = Control (Điều khiển) | 20 = Data (Active)."
    }
  },
  {
    "id": "NEW-416",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Active vs Passive FTP",
    "prompt": "Vì sao chế độ Passive FTP (PASV) được chọn làm mặc định hiện nay thay vì Active FTP (PORT)?",
    "options": [
      {
        "key": "a",
        "text": "Ở Passive FTP, Client chủ động nối tới cổng động của Server nên ít bị Tường lửa/NAT phía Client chặn hơn (Active thì Server từ cổng 20 gọi ngược về Client nên hay bị chặn)"
      },
      {
        "key": "b",
        "text": "Passive FTP mã hóa dữ liệu bằng SSH cổng 22"
      },
      {
        "key": "c",
        "text": "Active FTP chỉ dùng giao thức UDP"
      },
      {
        "key": "d",
        "text": "Passive FTP không cần cổng 21 điều khiển"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Tường lửa/NAT ở nhà người dùng thường cho phép kết nối đi RA nhưng chặn kết nối lạ từ ngoài gọi NGƯỢC VÀO!",
    "explanation": {
      "summary": "Active: Server (:20) gọi ngược vào Client → dễ bị Firewall/NAT Client chặn; Passive: Client tự mở kết nối ra cổng động Server → vượt Firewall trơn tru!",
      "detail": "Ở Passive FTP, Client vẫn kết nối tới cổng 21 để điều khiển, gửi lệnh PASV rồi tự mở kết nối thứ 2 tới cổng động Server báo.",
      "wrongAnalysis": "Passive FTP vẫn là FTP (gửi dạng rõ), không tự mã hóa bằng SSH.",
      "tip": "Active = Server gọi ngược (hay bị chặn) | Passive = Client tự gọi ra (mặc định)!"
    }
  },
  {
    "id": "NEW-417",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Phân biệt FTP / FTPS / SFTP / TFTP",
    "prompt": "Tổ hợp giao thức truyền tệp và cổng hoạt động nào sau đây ĐÚNG hoàn toàn?",
    "options": [
      {
        "key": "a",
        "text": "FTP: TCP 21/20 | FTPS: TCP 21/990 (SSL/TLS) | SFTP: chỉ 1 cổng TCP 22 (qua SSH) | TFTP: UDP 69 (không xác thực)"
      },
      {
        "key": "b",
        "text": "FTP: UDP 21/20 | FTPS: TCP 22 | SFTP: TCP 990 | TFTP: TCP 69"
      },
      {
        "key": "c",
        "text": "SFTP là FTP chạy trên UDP 22 | TFTP chạy trên TCP 69 có mã hóa"
      },
      {
        "key": "d",
        "text": "Cả 4 giao thức đều dùng chung cổng TCP 21"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "SFTP chạy bên trong SSH (cổng 22, chỉ 1 kết nối!); TFTP siêu nhẹ không xác thực chạy trên UDP 69!",
    "explanation": {
      "summary": "FTP (TCP 21/20 rõ) | FTPS (TCP 21 Explicit / 990 Implicit — SSL/TLS) | SFTP (1 cổng TCP 22 qua SSH) | TFTP (UDP 69, không xác thực).",
      "detail": "TFTP thường dùng trong mạng LAN để sao lưu cấu hình Router/Switch hoặc boot qua mạng (PXE).",
      "wrongAnalysis": "Cực hay nhầm SFTP (giao thức khác chạy trên SSH 22) với FTPS (FTP + TLS cổng 21/990)!",
      "tip": "FTPS = FTP + TLS (21/990) | SFTP = SSH (chỉ TCP 22) | TFTP = UDP 69!"
    }
  },
  {
    "id": "NEW-418",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Đường đi Email & Bảng cổng",
    "prompt": "Khi Mail Server gửi đẩy thư sang Mail Server nhận, nó hỏi bản ghi DNS nào và dùng giao thức + cổng gì; cặp cổng Thường/Bảo mật của POP3 và IMAP là bao nhiêu?",
    "options": [
      {
        "key": "a",
        "text": "Hỏi bản ghi MX, chuyển bằng SMTP cổng 25 | POP3: 110 / 995 | IMAP: 143 / 993"
      },
      {
        "key": "b",
        "text": "Hỏi bản ghi PTR, chuyển bằng POP3 cổng 110 | SMTP: 25 / 465 | IMAP: 110 / 995"
      },
      {
        "key": "c",
        "text": "Hỏi bản ghi MX, chuyển bằng IMAP cổng 143 | POP3: 143 / 993 | IMAP: 110 / 995"
      },
      {
        "key": "d",
        "text": "Hỏi bản ghi AAAA, chuyển bằng HTTP cổng 80 | POP3: 25 / 587 | IMAP: 465 / 993"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Chuyển thư giữa 2 Server = SMTP 25 (Client gửi lên Server dùng 587/465). POP3 = 110/995; IMAP = 143/993!",
    "explanation": {
      "summary": "Mail gửi hỏi DNS bản ghi MX → chuyển sang Mail nhận bằng SMTP cổng 25; POP3 (110/995); IMAP (143/993); SMTP Client (587/465).",
      "detail": "MUA (Outlook, Thunderbird, Webmail) gửi lên Mail Server bằng SMTP 587 (STARTTLS) hoặc 465 (SMTPS), sau đó lấy thư về bằng POP3 hoặc IMAP.",
      "wrongAnalysis": "Hay đảo nhầm cặp cổng POP3 (110/995) với IMAP (143/993).",
      "tip": "SMTP (25, 587 / 465) | POP3 (110 / 995) | IMAP (143 / 993)."
    }
  },
  {
    "id": "NEW-419",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "POP3 vs IMAP",
    "prompt": "So sánh POP3 và IMAP khi sử dụng Email trên nhiều thiết bị (điện thoại + laptop + máy tính bảng):",
    "options": [
      {
        "key": "a",
        "text": "IMAP giữ thư trên Server nên đồng bộ trạng thái đã đọc/thư mục trên mọi thiết bị; POP3 tải về máy và mặc định xóa trên Server nên khó đồng bộ"
      },
      {
        "key": "b",
        "text": "POP3 giữ thư trên Server để đồng bộ nhiều máy; IMAP tải về xóa ngay trên Server"
      },
      {
        "key": "c",
        "text": "Cả POP3 và IMAP đều dùng để GỬI email đi"
      },
      {
        "key": "d",
        "text": "POP3 không thể đọc thư khi mất kết nối Internet"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Giao thức nào lưu thư trên 'đám mây' (Server) để bạn mở điện thoại hay laptop đều thấy giống hệt nhau?",
    "explanation": {
      "summary": "IMAP giữ thư trên Server → đồng bộ mượt trên nhiều thiết bị (phổ biến nhất hiện nay); POP3 tải về máy, mặc định xóa trên Server (đọc offline được, ít tốn ổ Server nhưng khó đồng bộ).",
      "detail": "Cả POP3 và IMAP đều là giao thức NHẬN thư (không dùng để gửi — gửi thư là SMTP).",
      "wrongAnalysis": "POP3 đọc được offline vì đã tải thư về ổ cứng máy tính!",
      "tip": "POP3 = Kéo về máy (1 máy) | IMAP = Giữ trên Server (đồng bộ nhiều máy)!"
    }
  },
  {
    "id": "NEW-420",
    "chapter": "4",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "MIME, Bcc & SPF/DKIM/DMARC",
    "prompt": "Chuẩn mở rộng giúp gửi tiếng Việt có dấu (UTF-8), ảnh, tệp đính kèm qua Email là gì; và bộ 3 cơ chế DNS chống giả mạo Email (SPF, DKIM, DMARC) có vai trò lần lượt là:",
    "options": [
      {
        "key": "a",
        "text": "MIME | SPF: server được phép gửi; DKIM: chữ ký số trên thư; DMARC: chính sách xử lý thư trượt SPF/DKIM"
      },
      {
        "key": "b",
        "text": "HTML | SPF: mã hóa file; DKIM: gửi ẩn người nhận; DMARC: nén ảnh"
      },
      {
        "key": "c",
        "text": "DNSSEC | SPF: chữ ký số; DKIM: chính sách xử lý; DMARC: danh sách IP"
      },
      {
        "key": "d",
        "text": "MIME | Cả SPF, DKIM và DMARC đều dùng để tăng dung lượng hộp thư"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Chuẩn 4 chữ cái M-I-M-E; SPF = khai báo ai được phép gửi, DKIM = chữ ký số, DMARC = chính sách xử lý!",
    "explanation": {
      "summary": "MIME cho phép gửi UTF-8/HTML/ảnh/file đính kèm; SPF (ai được gửi) + DKIM (chữ ký số chống sửa) + DMARC (chính sách từ chối/spam khi trượt).",
      "detail": "Ngoài ra: Cc = đồng gửi (mọi người đều thấy nhau); Bcc = gửi ẩn (không ai thấy người nằm trong Bcc).",
      "wrongAnalysis": "Không nhầm vai trò của SPF (danh sách IP/server được gửi) với DKIM (chữ ký số xác thực nội dung).",
      "tip": "MIME = tiếng Việt/file | Bcc = ẩn | SPF (ai gửi) + DKIM (chữ ký) + DMARC (xử lý)."
    }
  },
  {
    "id": "NEW-501",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Workgroup vs Domain",
    "prompt": "Nơi lưu tài khoản và giao thức xác thực mặc định của mô hình Workgroup vs Domain (Active Directory) lần lượt là:",
    "options": [
      {
        "key": "a",
        "text": "Workgroup: SAM / NTLM | Domain: NTDS.dit (trên DC) / Kerberos (có Single Sign-On)"
      },
      {
        "key": "b",
        "text": "Workgroup: NTDS.dit / Kerberos | Domain: SAM / NTLM"
      },
      {
        "key": "c",
        "text": "Workgroup: LDAP / RADIUS | Domain: SAM / TACACS+"
      },
      {
        "key": "d",
        "text": "Cả hai đều lưu chung tại tệp hosts"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Workgroup lưu cục bộ ở tệp 3 chữ SAM; Domain lưu tập trung ở NTDS.dit và xác thực cấp vé TGT bằng Kerberos!",
    "explanation": {
      "summary": "Workgroup (< 10–20 máy): SAM + NTLM; Domain (Active Directory): NTDS.dit trên DC + Kerberos (SSO).",
      "detail": "Trong Domain nên triển khai tối thiểu 2 Domain Controller (DC) chạy multi-master để dự phòng khi 1 DC gặp sự cố.",
      "wrongAnalysis": "Hay đảo nhầm NTLM (Workgroup) với Kerberos (Domain).",
      "tip": "Workgroup = SAM + NTLM | Domain = NTDS.dit + Kerberos (SSO)."
    }
  },
  {
    "id": "NEW-502",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Bẫy Windows Home & DNS join Domain",
    "prompt": "Phiên bản Windows Client nào KHÔNG join được Domain, và nguyên nhân phổ biến nhất khiến máy Windows Pro không tìm thấy Domain khi join là gì?",
    "options": [
      {
        "key": "a",
        "text": "Windows Home không join được | Lỗi phổ biến nhất: trỏ DNS ra 8.8.8.8 thay vì IP của DC (không tìm được bản ghi SRV)"
      },
      {
        "key": "b",
        "text": "Windows Pro không join được | Lỗi do chưa bật Wi-Fi 5 GHz"
      },
      {
        "key": "c",
        "text": "Windows Enterprise không join được | Lỗi do thiếu bản ghi MX"
      },
      {
        "key": "d",
        "text": "Mọi bản Windows đều join được | Lỗi do chưa bật NAT"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Bản dành cho gia đình không join được Domain; Active Directory bắt buộc cần DNS nội bộ chứa bản ghi định vị dịch vụ S-R-V!",
    "explanation": {
      "summary": "Windows Home KHÔNG join được Domain (cần Pro/Enterprise/Education). Lỗi join Domain số 1: máy trạm trỏ DNS ra 8.8.8.8 thay vì IP của DC (nên không phân giải được bản ghi SRV).",
      "detail": "Máy trạm dùng bản ghi SRV (vd _ldap._tcp.dc._msdcs.abc.local) để tìm Domain Controller khi join và đăng nhập.",
      "wrongAnalysis": "Rất nhiều sinh viên khi lab để DNS 8.8.8.8 nên join Domain báo lỗi mãi không được!",
      "tip": "Home = KHÔNG join Domain | Join lỗi = kiểm tra DNS (phải trỏ IP DC, không trỏ 8.8.8.8)!"
    }
  },
  {
    "id": "NEW-503",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Kerberos & LDAP",
    "prompt": "Trong Active Directory, quá trình xác thực Kerberos cấp loại vé nào để đạt Single Sign-On, và giao thức LDAP / LDAPS dùng cặp cổng TCP nào?",
    "options": [
      {
        "key": "a",
        "text": "Cấp vé TGT (từ KDC/DC) rồi dùng TGT xin Service Ticket | LDAP: TCP 389 / LDAPS: TCP 636"
      },
      {
        "key": "b",
        "text": "Cấp vé BPDU | LDAP: TCP 21 / LDAPS: TCP 22"
      },
      {
        "key": "c",
        "text": "Cấp vé DHCPOFFER | LDAP: UDP 53 / LDAPS: TCP 443"
      },
      {
        "key": "d",
        "text": "Không dùng vé, gửi mật khẩu dạng rõ mỗi lần mở thư mục | LDAP: TCP 3389"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Vé cấp lúc đăng nhập tên viết tắt 3 chữ T-G-T; cổng truy vấn thư mục LDAP là 389 (bảo mật 636)!",
    "explanation": {
      "summary": "Kerberos: Đăng nhập → DC (KDC) cấp vé TGT → Truy cập File Server dùng TGT xin Service Ticket (SSO). LDAP = TCP 389, LDAPS = TCP 636.",
      "detail": "Tên phân biệt (DN — Distinguished Name) trong LDAP có dạng: CN=Nguyen Van A,OU=KeToan,DC=abc,DC=local.",
      "wrongAnalysis": "3389 là RDP (điều khiển từ xa Windows), không phải LDAP (389)!",
      "tip": "Kerberos = TGT + Service Ticket (SSO) | LDAP = 389 / LDAPS = 636."
    }
  },
  {
    "id": "NEW-504",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Cấu trúc Logic AD",
    "prompt": "Thứ tự phân cấp cấu trúc LOGIC của Active Directory từ cao nhất xuống thấp nhất là:",
    "options": [
      {
        "key": "a",
        "text": "Forest → Tree → Domain → OU → Object"
      },
      {
        "key": "b",
        "text": "Domain → Forest → Tree → OU → Object"
      },
      {
        "key": "c",
        "text": "Site → Forest → Domain → OU → Object"
      },
      {
        "key": "d",
        "text": "Tree → Domain → Forest → Object → OU"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Rừng (ranh giới bảo mật cao nhất) → Cây (tên DNS liên tục) → Miền → Ngăn tủ (OU) → Đối tượng!",
    "explanation": {
      "summary": "Forest → Tree → Domain → OU → Object.",
      "detail": "Forest là ranh giới bảo mật cao nhất (dùng chung Schema, Configuration, Global Catalog). OU (Organizational Unit) dùng gom đối tượng, ủy quyền quản trị và liên kết GPO.",
      "wrongAnalysis": "Site thuộc cấu trúc VẬT LÝ (độc lập với Domain), không nằm trong cây Logic.",
      "tip": "Logic: Rừng (Forest) → Cây (Tree) → Miền (Domain) → Ngăn tủ (OU) → Đồ vật (Object)."
    }
  },
  {
    "id": "NEW-505",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Quan hệ tin cậy (Trust)",
    "prompt": "Quan hệ tin cậy (Trust) giữa các Domain nằm trong CÙNG MỘT FOREST có đặc điểm gì?",
    "options": [
      {
        "key": "a",
        "text": "Tự động tạo, 2 chiều và có tính bắc cầu (transitive)"
      },
      {
        "key": "b",
        "text": "Phải tạo thủ công và chỉ có 1 chiều"
      },
      {
        "key": "c",
        "text": "Không hỗ trợ tin cậy giữa các Domain khác Tree"
      },
      {
        "key": "d",
        "text": "Chỉ có 1 chiều từ Domain con lên Domain cha"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Trong cùng 1 Forest, mọi Domain mặc định tin cậy lẫn nhau theo cả 2 hướng và bắc cầu (A tin B, B tin C ⇒ A tin C)!",
    "explanation": {
      "summary": "Cùng Forest: Trust tự động tạo, 2 chiều, bắc cầu (transitive). Khác Forest mới phải tạo thủ công (có thể 1 chiều).",
      "detail": "Nhờ tính bắc cầu, user ở Domain A có thể được cấp quyền truy cập tài nguyên ở Domain C trong cùng Forest.",
      "wrongAnalysis": "Không nhầm Trust trong cùng Forest với External/Forest Trust tạo thủ công giữa 2 Forest khác nhau.",
      "tip": "Cùng Forest = Tự động + 2 chiều + Bắc cầu!"
    }
  },
  {
    "id": "NEW-506",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Cấu trúc Vật lý (DC, GC, Site)",
    "prompt": "Trong cấu trúc VẬT LÝ của Active Directory, vai trò của Global Catalog (GC) và Site lần lượt là gì?",
    "options": [
      {
        "key": "a",
        "text": "GC: lưu 1 phần thuộc tính mọi đối tượng toàn Forest (tìm nhanh, kiểm tra Universal Group) | Site: tập hợp subnet tốc độ cao (xác thực DC gần nhất & điều khiển lịch sao chép WAN)"
      },
      {
        "key": "b",
        "text": "GC: gán GPO cho từng phòng ban | Site: thay thế cho Domain"
      },
      {
        "key": "c",
        "text": "GC: cấp phát IP tự động | Site: lưu tệp SAM cục bộ"
      },
      {
        "key": "d",
        "text": "Cả GC và Site đều thuộc cấu trúc Logic"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "GC giống 'mục lục tổng hợp toàn Rừng' (DC đầu tiên mặc định là GC); Site giống '1 chi nhánh kết nối nhanh'!",
    "explanation": {
      "summary": "Global Catalog lưu 1 phần thuộc tính toàn Forest để tìm kiếm & xác thực Universal Group; Site gom các subnet tốc độ cao giúp chọn DC gần nhất & tối ưu sao chép WAN.",
      "detail": "Cấu trúc vật lý (DC, GC, Site) độc lập với cấu trúc logic (1 Domain có thể trải qua nhiều Site, hoặc 1 Site chứa nhiều Domain).",
      "wrongAnalysis": "Đừng nhầm Site (vật lý theo mạng IP) với OU (logic theo cơ cấu phòng ban).",
      "tip": "GC = Mục lục toàn Forest | Site = Chi nhánh (subnet nhanh, chọn DC gần)."
    }
  },
  {
    "id": "NEW-507",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "5 vai trò FSMO (Forest vs Domain)",
    "prompt": "Trong 5 vai trò FSMO (kiểm tra bằng 'netdom query fsmo'), HAI vai trò nào thuộc phạm vi toàn FOREST và BA vai trò nào thuộc phạm vi từng DOMAIN?",
    "options": [
      {
        "key": "a",
        "text": "Forest (2): Schema Master, Domain Naming Master | Domain (3): RID Master, PDC Emulator, Infrastructure Master"
      },
      {
        "key": "b",
        "text": "Forest (2): PDC Emulator, RID Master | Domain (3): Schema, Domain Naming, Infrastructure"
      },
      {
        "key": "c",
        "text": "Forest (3): Schema, RID, PDC | Domain (2): Domain Naming, Infrastructure"
      },
      {
        "key": "d",
        "text": "Cả 5 vai trò đều nằm ở phạm vi từng Domain"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "2 việc lớn ảnh hưởng cả Rừng: thay đổi cấu trúc (Schema) và thêm/xóa tên Miền (Domain Naming)! 3 việc còn lại ở từng Domain.",
    "explanation": {
      "summary": "2 cấp Forest: Schema Master & Domain Naming Master | 3 cấp Domain: RID Master, PDC Emulator & Infrastructure Master.",
      "detail": "Trong 1 Forest chỉ có ĐÚNG 1 Schema Master và 1 Domain Naming Master; còn mỗi Domain có riêng 1 RID, 1 PDC Emulator, 1 Infrastructure Master.",
      "wrongAnalysis": "Hay nhầm PDC Emulator là cấp Forest — thực tế PDC Emulator là cấp DOMAIN!",
      "tip": "FSMO = 2 Forest (Schema + Domain Naming) + 3 Domain (RID + PDC + Infra)."
    }
  },
  {
    "id": "NEW-508",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Chức năng PDC Emulator & RID Master",
    "prompt": "Vai trò FSMO nào chịu trách nhiệm đồng bộ thời gian, ưu tiên đổi mật khẩu & khóa tài khoản; và vai trò nào cấp khối số để tạo SID cho đối tượng mới?",
    "options": [
      {
        "key": "a",
        "text": "PDC Emulator và RID Master"
      },
      {
        "key": "b",
        "text": "Schema Master và Infrastructure Master"
      },
      {
        "key": "c",
        "text": "Domain Naming Master và PDC Emulator"
      },
      {
        "key": "d",
        "text": "RID Master và Schema Master"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Đồng bộ giờ + mật khẩu + khóa tài khoản là vai trò bắt đầu bằng P-D-C; cấp khối tạo SID là R-I-D!",
    "explanation": {
      "summary": "PDC Emulator = đồng bộ thời gian, ưu tiên đổi mật khẩu, khóa tài khoản; RID Master = cấp khối RID tạo SID duy nhất.",
      "detail": "Nếu RID Master chết lâu không cấp được khối RID mới thì không thể tạo thêm User/Group/Computer mới trong Domain.",
      "wrongAnalysis": "Infrastructure Master chỉ cập nhật tham chiếu đối tượng giữa các Domain khác nhau.",
      "tip": "PDC = Giờ + Mật khẩu + Khóa TK | RID = Tạo SID!"
    }
  },
  {
    "id": "NEW-509",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Security vs Distribution Group",
    "prompt": "Quản trị viên tạo một nhóm phòng Kinh Doanh để cấp quyền NTFS truy cập thư mục chia sẻ nhưng không thể chọn nhóm đó trong thẻ Security. Khả năng cao nhóm đó đã bị tạo nhầm thành loại nào?",
    "options": [
      {
        "key": "a",
        "text": "Distribution Group"
      },
      {
        "key": "b",
        "text": "Security Group"
      },
      {
        "key": "c",
        "text": "Global Security Group"
      },
      {
        "key": "d",
        "text": "Domain Local Security Group"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Trong AD có 2 loại Group: 1 loại có SID để cấp quyền, loại kia chỉ dùng để gửi Email nhóm!",
    "explanation": {
      "summary": "Distribution Group không có SID và chỉ dùng gửi email nhóm nên KHÔNG thể dùng để cấp quyền tài nguyên.",
      "detail": "Muốn cấp quyền NTFS/Share, bắt buộc phải chọn Group Type là Security Group.",
      "wrongAnalysis": "Global và Domain Local là phạm vi (Scope), không phải lý do không cấp quyền được nếu Type là Security.",
      "tip": "Cấp quyền = Security Group (có SID) | Gửi mail = Distribution Group."
    }
  },
  {
    "id": "NEW-510",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Chiến lược AGDLP ⭐",
    "prompt": "Theo chiến lược AGDLP của Microsoft, thứ tự gán chuẩn từ tài khoản nhân viên an.nv đến quyền NTFS Modify trên thư mục KeToan là:",
    "options": [
      {
        "key": "a",
        "text": "an.nv (Account) → G_KeToan (Global) → DL_KeToan_Modify (Domain Local) → NTFS Modify (Permission)"
      },
      {
        "key": "b",
        "text": "an.nv → DL_KeToan_Modify → G_KeToan → NTFS Modify"
      },
      {
        "key": "c",
        "text": "G_KeToan → an.nv → NTFS Modify → DL_KeToan_Modify"
      },
      {
        "key": "d",
        "text": "an.nv → Distribution Group → NTFS Modify"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Đọc đúng 4 chữ A – G – DL – P: Tài khoản → Global ('ai là ai') → Domain Local ('quyền gì trên tài nguyên') → Quyền!",
    "explanation": {
      "summary": "AGDLP = Account → Global Group → Domain Local Group → Permission.",
      "detail": "Global gom người dùng theo vai trò/phòng ban ('ai là ai'); Domain Local đại diện mức quyền trên tài nguyên ('quyền gì, ở đâu'). Universal (U) dùng khi gom Global của nhiều Domain.",
      "wrongAnalysis": "Đừng đảo ngược Domain Local lên trước Global!",
      "tip": "A → G (ai là ai) → DL (quyền gì) → P (cấp quyền)!"
    }
  },
  {
    "id": "NEW-511",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Tính quyền Share + NTFS (Qua mạng)",
    "prompt": "Thư mục Data có quyền Share cho User Nam là Read, còn quyền NTFS cho Nam là Full Control. Quyền hiệu lực của Nam khi truy cập cục bộ (tại máy chủ) vs khi truy cập QUA MẠNG lần lượt là:",
    "options": [
      {
        "key": "a",
        "text": "Cục bộ: Full Control | Qua mạng: Read"
      },
      {
        "key": "b",
        "text": "Cục bộ: Read | Qua mạng: Full Control"
      },
      {
        "key": "c",
        "text": "Cả cục bộ và qua mạng đều là Full Control"
      },
      {
        "key": "d",
        "text": "Cả cục bộ và qua mạng đều là Read"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Share CHỈ có tác dụng khi đi qua mạng (ngồi tại chỗ chỉ xét NTFS); khi đi qua mạng phải qua 2 cửa → cửa nào CHẶT HƠN sẽ quyết định!",
    "explanation": {
      "summary": "Ngồi cục bộ chỉ áp dụng NTFS (Full Control); truy cập qua mạng lấy quyền CHẶT HƠN giữa Share (Read) và NTFS (Full Control) → Read!",
      "detail": "Vì vậy thực tế người ta đặt Share = Authenticated Users: Full Control để mọi phân quyền chi tiết hoàn toàn do NTFS quyết định.",
      "wrongAnalysis": "Rất hay chọn nhầm Full Control cho trường hợp qua mạng (tưởng lấy quyền lớn hơn — SAI!).",
      "tip": "Share = chỉ qua mạng | Qua mạng = lấy CHẶT HƠN giữa Share & NTFS!"
    }
  },
  {
    "id": "NEW-512",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Tính quyền NTFS (Deny thắng Allow)",
    "prompt": "User Hoa thuộc nhóm G1 (NTFS: Read), nhóm G2 (NTFS: Write) và nhóm G3 (NTFS: Deny Write) trên thư mục BaoCao (Share: Full Control). Quyền hiệu lực của Hoa trên BaoCao là:",
    "options": [
      {
        "key": "a",
        "text": "Chỉ có quyền Read (Deny Write chỉ hủy Write, vẫn còn Read)"
      },
      {
        "key": "b",
        "text": "Không có bất kỳ quyền nào (kể cả Read cũng mất)"
      },
      {
        "key": "c",
        "text": "Read & Write bình thường"
      },
      {
        "key": "d",
        "text": "Full Control"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Bước 1 cộng dồn các quyền Allow (Read + Write); Bước 2 áp Deny (Deny Write chỉ hủy đúng quyền nào?)!",
    "explanation": {
      "summary": "Cộng dồn Allow = Read + Write; áp Deny Write → hủy mỗi quyền Write → Hoa vẫn giữ nguyên quyền Read!",
      "detail": "Quy tắc NTFS: quyền Allow giữa các nhóm được cộng dồn; quyền Deny luôn thắng Allow nhưng chỉ triệt tiêu đúng quyền bị Deny (trừ khi Deny Full Control mới mất sạch).",
      "wrongAnalysis": "Bẫy rất hay gặp: thấy có chữ Deny là chọn ngay 'Không có quyền gì' — chỉ mất sạch khi bị Deny Full Control hoặc Deny Read!",
      "tip": "NTFS: Allow cộng dồn | Deny thắng Allow (nhưng Deny cái gì thì hủy đúng cái đó)!"
    }
  },
  {
    "id": "NEW-513",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Công cụ quản trị AD & PowerShell",
    "prompt": "Lệnh mở giao diện quản trị Active Directory Users and Computers trên Windows Server là gì, và lệnh PowerShell nào dùng để khóa/vô hiệu hóa một tài khoản AD?",
    "options": [
      {
        "key": "a",
        "text": "dsa.msc | Disable-ADAccount"
      },
      {
        "key": "b",
        "text": "gpmc.msc | Stop-ADUser"
      },
      {
        "key": "c",
        "text": "secpol.msc | Delete-ADAccount"
      },
      {
        "key": "d",
        "text": "rsop.msc | Lock-ADUser"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "AD Users & Computers viết tắt là d-s-a.msc; vô hiệu hóa tài khoản trong PowerShell bắt đầu bằng 'Disable-AD...'.",
    "explanation": {
      "summary": "dsa.msc mở AD Users and Computers; PowerShell vô hiệu hóa tài khoản là Disable-ADAccount.",
      "detail": "Các lệnh PowerShell AD phổ biến khác: New-ADOrganizationalUnit, New-ADUser, New-ADGroup, Add-ADGroupMember. Quản trị GPO dùng GPMC (gpmc.msc).",
      "wrongAnalysis": "gpmc.msc là Group Policy Management Console; rsop.msc là xem kết quả GPO.",
      "tip": "dsa.msc = AD Users & Computers | gpmc.msc = GPO | rsop.msc = kết quả GPO."
    }
  },
  {
    "id": "NEW-514",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "2 nhánh GPO & Policies vs Preferences",
    "prompt": "Phân biệt nhánh Computer Configuration vs User Configuration trong GPO, và Policies vs Preferences:",
    "options": [
      {
        "key": "a",
        "text": "Computer áp dụng khi khởi động máy, User áp dụng khi đăng nhập | Policies bắt buộc (user không đổi được), Preferences chỉ là mặc định (user đổi được)"
      },
      {
        "key": "b",
        "text": "Computer áp dụng khi đăng nhập, User áp dụng khi khởi động | Preferences bắt buộc hơn Policies"
      },
      {
        "key": "c",
        "text": "Cả hai nhánh đều chỉ áp dụng khi tắt máy | Policies và Preferences giống hệt nhau"
      },
      {
        "key": "d",
        "text": "User Configuration cấu hình Windows Firewall; Computer Configuration ẩn Control Panel"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cài đặt của MÁY chạy khi bật máy; cài đặt của NGƯỜI chạy lúc đăng nhập. Policy = luật cứng, Preference = gợi ý mặc định!",
    "explanation": {
      "summary": "Computer = lúc startup (Firewall, chặn USB, Password Policy, cài .msi); User = lúc logon (hình nền, ẩn Control Panel, ánh xạ ổ đĩa). Policies = bắt buộc; Preferences = mặc định.",
      "detail": "Hai GPO mặc định khi dựng Domain: Default Domain Policy (chứa chính sách mật khẩu & khóa tài khoản) và Default Domain Controllers Policy.",
      "wrongAnalysis": "Chính sách mật khẩu toàn Domain phải đặt trong nhánh Computer của Default Domain Policy!",
      "tip": "Computer = Startup | User = Logon | Policy = Cứng, Preference = Mềm."
    }
  },
  {
    "id": "NEW-515",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Thứ tự áp dụng GPO (LSDOU) ⭐",
    "prompt": "GPO được áp dụng theo thứ tự LSDOU (Local → Site → Domain → OU). Nếu Domain GPO đặt hình nền Xanh và OU phòng Kế toán đặt hình nền Đỏ (không có Enforced), máy trong OU Kế toán hiện hình nền màu gì?",
    "options": [
      {
        "key": "a",
        "text": "Màu Đỏ (vì áp dụng SAU ghi đè TRƯỚC — OU gần đối tượng nhất thắng)"
      },
      {
        "key": "b",
        "text": "Màu Xanh (vì Domain cấp lớn hơn nên đè OU)"
      },
      {
        "key": "c",
        "text": "Không áp dụng GPO nào"
      },
      {
        "key": "d",
        "text": "Đổi màu ngẫu nhiên mỗi 90 phút"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Trong chuỗi Local → Site → Domain → OU, cái chạy SAU CÙNG sẽ đè lên cái chạy trước đó!",
    "explanation": {
      "summary": "Thứ tự LSDOU: Local → Site → Domain → OU (cha trước, con sau). Khi xung đột, GPO áp dụng SAU ghi đè TRƯỚC → OU con gần đối tượng nhất thắng!",
      "detail": "Trong cùng 1 cấp (ví dụ cùng 1 OU có 2 GPO), GPO có Link Order số NHỎ HƠN (số 1) được ưu tiên hơn (vì áp dụng sau cùng).",
      "wrongAnalysis": "Lỗi sai kinh điển: cứ nghĩ Domain to hơn nên đè OU — hoàn toàn ngược lại!",
      "tip": "LSDOU: SAU đè TRƯỚC → OU gần nhất thắng | Cùng cấp: Link Order số 1 thắng!"
    }
  },
  {
    "id": "NEW-516",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Block Inheritance vs Enforced",
    "prompt": "OU NhanSu bật 'Block Inheritance' (chặn kế thừa từ trên xuống), nhưng GPO ở cấp Domain được đánh dấu 'Enforced' (No Override). Kết quả nào xảy ra?",
    "options": [
      {
        "key": "a",
        "text": "Domain GPO VẪN áp dụng xuống OU NhanSu vì Enforced luôn thắng và vượt qua cả Block Inheritance"
      },
      {
        "key": "b",
        "text": "OU NhanSu chặn thành công Domain GPO"
      },
      {
        "key": "c",
        "text": "Chỉ áp dụng các thiết lập Preferences"
      },
      {
        "key": "d",
        "text": "Domain GPO tự động bị gỡ liên kết"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Enforced là 'lệnh tối thượng' của quản trị viên tổng — không gì chặn hay ghi đè được nó!",
    "explanation": {
      "summary": "Enforced (No Override) không thể bị ghi đè bởi cấp dưới và VƯỢT QUA cả Block Inheritance.",
      "detail": "Block Inheritance đặt trên OU chỉ chặn được các GPO cấp trên KHÔNG bật Enforced.",
      "wrongAnalysis": "Hay nghĩ Block Inheritance mạnh hơn Enforced — thực tế Enforced luôn là mạnh nhất!",
      "tip": "Enforced > Block Inheritance > OU con > OU cha > Domain > Site > Local."
    }
  },
  {
    "id": "NEW-517",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Security Filtering vs WMI Filtering",
    "prompt": "Muốn một GPO gắn trên OU chỉ áp dụng cho ĐÚNG các máy đang chạy Windows 11 (bỏ qua máy Windows 10), ta cấu hình bộ lọc nào trên Tab Scope của GPO?",
    "options": [
      {
        "key": "a",
        "text": "WMI Filtering"
      },
      {
        "key": "b",
        "text": "Security Filtering"
      },
      {
        "key": "c",
        "text": "Block Inheritance"
      },
      {
        "key": "d",
        "text": "DNS Filtering"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Lọc theo User/Group là Security Filtering; còn lọc theo điều kiện phần cứng/phiên bản hệ điều hành là bộ lọc 3 chữ cái W-M-I!",
    "explanation": {
      "summary": "WMI Filtering lọc GPO theo điều kiện hệ thống (phiên bản Windows, RAM, ổ đĩa...); Security Filtering lọc theo User/Group/Computer (mặc định Authenticated Users).",
      "detail": "Cả hai bộ lọc đều nằm trên Tab Scope trong GPMC.",
      "wrongAnalysis": "Security Filtering chỉ lọc theo đối tượng/nhóm bảo mật, không kiểm tra được phiên bản HĐH Windows 10 hay 11.",
      "tip": "Lọc theo User/Group = Security Filtering | Lọc theo HĐH/Phần cứng = WMI Filtering!"
    }
  },
  {
    "id": "NEW-518",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Lỗi kinh điển khi cấu hình GPO",
    "prompt": "Vì sao GPO sau khi cấu hình nhánh User Configuration lại KHÔNG có tác dụng khi quản trị viên link vào OU chỉ chứa các đối tượng Computer, hoặc cố link vào thư mục mặc định 'Users'?",
    "options": [
      {
        "key": "a",
        "text": "Nhánh User chỉ áp dụng cho tài khoản User nằm trong OU đó; và thư mục mặc định Users/Computers là Container nên KHÔNG link được GPO"
      },
      {
        "key": "b",
        "text": "Vì GPO không hỗ trợ nhánh User Configuration"
      },
      {
        "key": "c",
        "text": "Vì phải khởi động lại Domain Controller 3 lần"
      },
      {
        "key": "d",
        "text": "Vì chưa cài đặt dịch vụ FTP"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Chính sách cho NGƯỜI phải link vào OU có chứa NGƯỜI! Và 2 thư mục mặc định Users/Computers không phải OU.",
    "explanation": {
      "summary": "2 lỗi kinh điển nhất khi làm GPO: (1) cấu hình nhánh User nhưng link vào OU chỉ chứa Computer (và ngược lại); (2) để đối tượng trong Container mặc định Users/Computers (không link được GPO).",
      "detail": "Giải pháp: luôn tạo OU riêng cho User/Computer rồi link đúng nhánh GPO tương ứng.",
      "wrongAnalysis": "Đừng nhầm biểu tượng Container mặc định Users/Computers với OU (biểu tượng thư mục có cuốn sổ nhỏ).",
      "tip": "Container KHÔNG link được GPO | Nhánh User phải link vào OU chứa User!"
    }
  },
  {
    "id": "NEW-519",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Chu kỳ & Lệnh cập nhật GPO",
    "prompt": "Máy trạm Windows tự làm mới GPO sau khoảng thời gian mặc định bao lâu, và dùng 2 lệnh nào để ép cập nhật ngay & xem GPO đang áp dụng?",
    "options": [
      {
        "key": "a",
        "text": "90 phút ± 30 phút | gpupdate /force và gpresult /r (hoặc rsop.msc)"
      },
      {
        "key": "b",
        "text": "8 ngày | ipconfig /renew và ipconfig /all"
      },
      {
        "key": "c",
        "text": "30 giây | netdom query fsmo và nslookup"
      },
      {
        "key": "d",
        "text": "24 giờ | dsa.msc và ping"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Chu kỳ khoảng 1,5 tiếng (dao động ± 30 phút tránh quá tải DC); lệnh bắt đầu bằng 'gp...'!",
    "explanation": {
      "summary": "Máy trạm tự làm mới GPO mỗi 90 ± 30 phút; ép cập nhật ngay = gpupdate /force; kiểm tra kết quả = gpresult /r (hoặc /h report.html) và rsop.msc.",
      "detail": "Khoảng dao động ± 30 phút (offset ngẫu nhiên) giúp hàng nghìn máy trạm không kéo GPO cùng 1 giây làm sập DC.",
      "wrongAnalysis": "8 ngày là Lease mặc định của DHCP Windows Server, không phải chu kỳ GPO.",
      "tip": "GPO = 90 ± 30 phút | Ép ngay = gpupdate /force | Xem = gpresult /r."
    }
  },
  {
    "id": "NEW-520",
    "chapter": "5",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Default Domain Policy",
    "prompt": "Chính sách độ dài mật khẩu tối thiểu, độ phức tạp mật khẩu và ngưỡng khóa tài khoản (Account Lockout Policy) toàn miền mặc định được cấu hình ở GPO nào?",
    "options": [
      {
        "key": "a",
        "text": "Default Domain Policy (nhánh Computer Configuration)"
      },
      {
        "key": "b",
        "text": "Default Domain Controllers Policy"
      },
      {
        "key": "c",
        "text": "Một GPO gắn riêng vào OU của phòng Kế toán"
      },
      {
        "key": "d",
        "text": "Local Policy trên từng máy Windows Home"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Đây là chính sách áp dụng chung cho toàn miền — nằm trong GPO mặc định đứng ở cấp Domain!",
    "explanation": {
      "summary": "Password Policy và Account Lockout Policy của Domain cấu hình trong Default Domain Policy (nhánh Computer Configuration).",
      "detail": "Default Domain Controllers Policy chỉ áp dụng riêng cho OU chứa các máy chủ Domain Controller.",
      "wrongAnalysis": "Chính sách mật khẩu Domain gắn ở cấp OU bình thường sẽ không đổi được mật khẩu tài khoản AD (trừ khi dùng Fine-Grained Password Policy).",
      "tip": "Mật khẩu & Khóa tài khoản toàn miền → Default Domain Policy!"
    }
  },
  {
    "id": "NEW-601",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Bộ ba CIA & Chống chối bỏ",
    "prompt": "Tin tặc nghe lén Wi-Fi lấy cắp bảng điểm, sửa điểm từ 5 thành 9 và đánh sập web trường bằng DDoS. Ba hành vi này lần lượt vi phạm 3 thuộc tính nào của bộ ba CIA?",
    "options": [
      {
        "key": "a",
        "text": "Bảo mật (Confidentiality) | Toàn vẹn (Integrity) | Sẵn sàng (Availability)"
      },
      {
        "key": "b",
        "text": "Toàn vẹn | Bảo mật | Sẵn sàng"
      },
      {
        "key": "c",
        "text": "Sẵn sàng | Toàn vẹn | Bảo mật"
      },
      {
        "key": "d",
        "text": "Xác thực | Phân quyền | Kiểm toán"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Đọc trộm = Bảo mật; sửa lén = Toàn vẹn; đánh sập không vào được = Sẵn sàng!",
    "explanation": {
      "summary": "Nghe lén → vi phạm Bảo mật (C) | Sửa dữ liệu → vi phạm Toàn vẹn (I) | Đánh sập/DDoS/Ransomware → vi phạm Sẵn sàng (A).",
      "detail": "Cơ chế bảo vệ: C (mã hóa, kiểm soát truy cập) • I (hàm băm, chữ ký số) • A (dự phòng, backup, chống DDoS). Chống chối bỏ (Non-repudiation) dùng chữ ký số & log.",
      "wrongAnalysis": "Không nhầm CIA (thuộc tính an toàn thông tin) với AAA (kiểm soát truy cập).",
      "tip": "C = Giữ bí mật | I = Không bị sửa | A = Cần là vào được!"
    }
  },
  {
    "id": "NEW-602",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Khái niệm Rủi ro (Risk)",
    "prompt": "Trong quản trị an toàn thông tin, Rủi ro (Risk) được xác định bởi công thức nào và 'Lỗ hổng (Vulnerability)' là gì?",
    "options": [
      {
        "key": "a",
        "text": "Risk = Khả năng xảy ra × Mức độ tác động | Vulnerability là điểm yếu trong hệ thống có thể bị lợi dụng"
      },
      {
        "key": "b",
        "text": "Risk = Tài sản + Tường lửa | Vulnerability là hành động tấn công cụ thể"
      },
      {
        "key": "c",
        "text": "Risk = Số máy tính × Băng thông | Vulnerability là phần mềm diệt virus"
      },
      {
        "key": "d",
        "text": "Risk = MTTD + MTTR | Vulnerability là bản sao lưu"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Rủi ro càng cao khi vừa dễ xảy ra vừa gây hậu quả nặng; lỗ hổng chính là 'điểm yếu' mở đường cho kẻ xấu!",
    "explanation": {
      "summary": "Risk = Khả năng xảy ra × Mức độ tác động; Vulnerability = điểm yếu hệ thống (còn Threat = mối đe dọa, Attack = hành động tấn công cụ thể).",
      "detail": "Phân biệt rõ: Asset (tài sản cần bảo vệ) → Vulnerability (điểm yếu) → Threat (khả năng lợi dụng) → Attack (hành động thực tế).",
      "wrongAnalysis": "Không nhầm Vulnerability (điểm yếu sẵn có) với Attack (hành động tấn công).",
      "tip": "Risk = Khả năng × Tác động | Vulnerability = Điểm yếu."
    }
  },
  {
    "id": "NEW-603",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Mô hình AAA",
    "prompt": "Ba chữ A trong mô hình AAA (Authentication, Authorization, Accounting) trả lời 3 câu hỏi nào và được triển khai phổ biến bằng cặp giao thức nào?",
    "options": [
      {
        "key": "a",
        "text": "Bạn là ai? — Bạn được làm gì? — Bạn đã làm gì? | Giao thức: RADIUS, TACACS+"
      },
      {
        "key": "b",
        "text": "Bạn ở đâu? — Dùng IP nào? — Gửi mấy gói? | Giao thức: RIP, OSPF"
      },
      {
        "key": "c",
        "text": "Mã hóa gì? — Băm gì? — Lưu ở đâu? | Giao thức: HTTP, FTP"
      },
      {
        "key": "d",
        "text": "Bạn được làm gì? — Bạn là ai? — Bạn đã làm gì? | Giao thức: DHCP, DNS"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Xác thực (biết là ai) → Phân quyền (được làm gì) → Kiểm toán ghi log (đã làm gì)! Cặp giao thức AAA là R... và T...+",
    "explanation": {
      "summary": "Authentication (Bạn là ai? — MFA ≥ 2 yếu tố) → Authorization (Bạn được làm gì? — ACL/RBAC) → Accounting (Bạn đã làm gì? — log). Giao thức: RADIUS, TACACS+.",
      "detail": "MFA (Xác thực đa yếu tố) kết hợp ít nhất 2 loại yếu tố khác nhau (biết: mật khẩu, có: thẻ/OTP, là: vân tay/khuôn mặt).",
      "wrongAnalysis": "Nhớ đúng thứ tự: xác thực danh tính (Authentication) trước rồi mới phân quyền (Authorization).",
      "tip": "AAA = Ai? → Làm gì? → Đã làm gì? (RADIUS / TACACS+)."
    }
  },
  {
    "id": "NEW-604",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Nguyên tắc thiết kế an toàn",
    "prompt": "Ba nguyên tắc: 'chỉ cấp quyền vừa đủ làm việc', 'xây nhiều lớp bảo vệ từ vật lý đến dữ liệu' và 'không tin mặc định bất kỳ ai kể cả bên trong mạng' lần lượt là:",
    "options": [
      {
        "key": "a",
        "text": "Least privilege | Defense in depth | Zero Trust"
      },
      {
        "key": "b",
        "text": "Zero Trust | Fail-safe | Separation of duties"
      },
      {
        "key": "c",
        "text": "Default deny | Least privilege | No security through obscurity"
      },
      {
        "key": "d",
        "text": "Defense in depth | Zero Trust | Least privilege"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Đặc quyền tối thiểu (Least...) • Phòng thủ chiều sâu (Defense in...) • Không tin mặc định (Zero...)!",
    "explanation": {
      "summary": "Least privilege (đặc quyền tối thiểu) | Defense in depth (phòng thủ nhiều lớp) | Zero Trust (không tin mặc định).",
      "detail": "Các nguyên tắc khác: Default deny (mặc định từ chối), Separation of duties (phân tách nhiệm vụ), Fail-safe (an toàn khi lỗi), No security through obscurity (không chỉ dựa vào che giấu).",
      "wrongAnalysis": "Đọc kỹ thứ tự 3 cụm từ trong câu hỏi để tránh chọn đáp án bị đảo vị trí.",
      "tip": "Quyền vừa đủ = Least privilege | Nhiều lớp = Defense in depth | Không tin ai = Zero Trust."
    }
  },
  {
    "id": "NEW-605",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Tấn công Thụ động vs Chủ động & APT",
    "prompt": "So sánh tấn công Thụ động và Chủ động, và khái niệm APT (Advanced Persistent Threat) là gì?",
    "options": [
      {
        "key": "a",
        "text": "Thụ động: chỉ nghe lén/phân tích lưu lượng (khó phát hiện, phá Bảo mật) | Chủ động: sửa/giả/gián đoạn (phá Toàn vẹn, Sẵn sàng) | APT: tấn công có chủ đích, ẩn náu kéo dài nhiều tháng"
      },
      {
        "key": "b",
        "text": "Thụ động dễ phát hiện hơn Chủ động | APT là phần mềm diệt virus"
      },
      {
        "key": "c",
        "text": "Thụ động phá Sẵn sàng; Chủ động chỉ nghe lén | APT là tấn công tự động ngẫu nhiên trong 1 phút"
      },
      {
        "key": "d",
        "text": "Tấn công từ bên ngoài luôn khó phát hiện hơn bên trong"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Rình nghe lén không để lại dấu vết = Thụ động; đụng tay sửa/phá = Chủ động; tấn công từ BÊN TRONG khó phát hiện hơn bên ngoài!",
    "explanation": {
      "summary": "Thụ động (nghe lén — khó phát hiện, phá Bảo mật) vs Chủ động (sửa/phá — phá Toàn vẹn/Sẵn sàng); APT = gián điệp có chủ đích, kéo dài.",
      "detail": "Tấn công từ BÊN TRONG (insider) khó phát hiện hơn bên ngoài vì kẻ tấn công vốn đã có tài khoản và quyền hợp lệ.",
      "wrongAnalysis": "Đừng nghĩ tấn công bên ngoài khó phát hiện hơn bên trong!",
      "tip": "Thụ động = Nghe lén (phá C) | Chủ động = Sửa/Phá (phá I, A) | APT = Nằm vùng có chủ đích."
    }
  },
  {
    "id": "NEW-606",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Phân biệt 6 loại Malware",
    "prompt": "Điểm khác biệt cốt lõi giữa Virus và Worm (Sâu), và loại mã độc nào giả dạng phần mềm hợp lệ để mở cửa hậu (backdoor)?",
    "options": [
      {
        "key": "a",
        "text": "Virus cần người dùng bấm chạy tệp để lây; Worm TỰ LÂY LAN qua mạng không cần người dùng | Mở cửa hậu: Trojan"
      },
      {
        "key": "b",
        "text": "Worm cần người dùng bấm chạy; Virus tự lây qua mạng | Mở cửa hậu: Ransomware"
      },
      {
        "key": "c",
        "text": "Virus mã hóa đòi tiền chuộc; Worm chỉ ghi phím | Mở cửa hậu: Spyware"
      },
      {
        "key": "d",
        "text": "Virus và Worm hoàn toàn giống nhau | Mở cửa hậu: Botnet"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Con 'sâu' (Worm) tự bò qua mạng được! Ngựa gỗ thành Troy (Trojan) giả vờ vô hại để lén mở cửa hậu!",
    "explanation": {
      "summary": "Virus bám tệp cần người chạy; Worm tự lây qua mạng; Trojan giả app tốt mở backdoor.",
      "detail": "3 loại còn lại: Ransomware (mã hóa đòi tiền chuộc), Botnet (mạng máy zombie nhận lệnh từ máy chủ C&C để đánh DDoS), Spyware/Keylogger (lén thu thập thông tin/phím gõ).",
      "wrongAnalysis": "Lỗi cực hay sai: nhầm Virus tự lây qua mạng thay vì Worm!",
      "tip": "Virus = cần người bấm | Worm = tự lây | Trojan = backdoor | Ransomware = đòi tiền chuộc."
    }
  },
  {
    "id": "NEW-607",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Social Engineering",
    "prompt": "Ghép ĐÚNG 4 hình thức tấn công phi kỹ thuật (Social Engineering): Phishing, Spear phishing, Smishing và Vishing:",
    "options": [
      {
        "key": "a",
        "text": "Phishing: email đại trà | Spear phishing: email nhắm đích danh 1 người | Smishing: tin nhắn SMS | Vishing: gọi điện thoại (Voice)"
      },
      {
        "key": "b",
        "text": "Phishing: gọi điện | Smishing: email | Vishing: tin nhắn SMS | Spear phishing: dùng USB"
      },
      {
        "key": "c",
        "text": "Cả 4 đều là tấn công khai thác lỗ hổng tầng 4 TCP"
      },
      {
        "key": "d",
        "text": "Smishing: giả danh trực tiếp | Vishing: mã hóa dữ liệu"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhìn chữ cái đầu: SMS → Smishing | Voice (giọng nói điện thoại) → Vishing | Spear (ngọn giáo nhắm thẳng 1 mục tiêu)!",
    "explanation": {
      "summary": "Phishing (email rộng) • Spear phishing (nhắm 1 người cụ thể) • Smishing (SMS) • Vishing (điện thoại Voice) • Pretexting (dựng kịch bản giả danh).",
      "detail": "Con người luôn là mắt xích yếu nhất trong chuỗi an toàn thông tin.",
      "wrongAnalysis": "Hay nhầm Smishing (SMS) với Vishing (Voice/điện thoại).",
      "tip": "SMS = Smishing | Voice = Vishing | 1 mục tiêu = Spear phishing!"
    }
  },
  {
    "id": "NEW-608",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Tấn công Tầng 2 & Khiên chặn ⭐",
    "prompt": "Cặp biện pháp phòng chống trực tiếp trên Switch cho 'MAC Flooding' (tràn bảng CAM) và 'ARP Spoofing' (MITM tầng 2) lần lượt là:",
    "options": [
      {
        "key": "a",
        "text": "Port Security và Dynamic ARP Inspection (DAI)"
      },
      {
        "key": "b",
        "text": "SYN cookies và WAF"
      },
      {
        "key": "c",
        "text": "DNSSEC và fail2ban"
      },
      {
        "key": "d",
        "text": "Backup 3-2-1 và Antivirus"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Chặn bơm MAC rác trên cổng Switch = Port Security; kiểm tra ARP động chống giả mạo = D-A-I!",
    "explanation": {
      "summary": "MAC Flooding → Port Security | ARP Spoofing → Dynamic ARP Inspection (DAI).",
      "detail": "Các tấn công tầng 2 khác: VLAN Hopping → tắt DTP + đổi Native VLAN khỏi VLAN 1; DHCP Starvation/Rogue → DHCP Snooping + Port Security.",
      "wrongAnalysis": "SYN cookies (tầng 4) và WAF (tầng 7) không chặn được tấn công tầng 2 nội bộ LAN!",
      "tip": "MAC Flood ↔ Port Security | ARP Spoof ↔ DAI | DHCP giả ↔ DHCP Snooping!"
    }
  },
  {
    "id": "NEW-609",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Tấn công Tầng 4: SYN Flood",
    "prompt": "Tấn công SYN Flood gửi liên tục gói TCP SYN mà KHÔNG hoàn tất bước ACK cuối làm đầy hàng đợi SYN_RECV trên máy chủ. Đây là tấn công tầng mấy, vi phạm thuộc tính nào và chống bằng gì?",
    "options": [
      {
        "key": "a",
        "text": "Tầng 4 (Transport) | Vi phạm Sẵn sàng (Availability) | Chống bằng SYN cookies và giới hạn tốc độ SYN"
      },
      {
        "key": "b",
        "text": "Tầng 2 (Data Link) | Vi phạm Bảo mật | Chống bằng Port Security"
      },
      {
        "key": "c",
        "text": "Tầng 7 (Application) | Vi phạm Toàn vẹn | Chống bằng WAF"
      },
      {
        "key": "d",
        "text": "Tầng 3 (Network) | Vi phạm Chống chối bỏ | Chống bằng DNSSEC"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Bắt tay 3 bước TCP (SYN – SYN/ACK – ACK) nằm ở Tầng 4! Làm máy chủ tê liệt = phá Sẵn sàng; khắc tinh có chữ 'SYN ...'!",
    "explanation": {
      "summary": "SYN Flood = tấn công Tầng 4, làm cạn hàng đợi kết nối (phá Sẵn sàng) → khắc tinh trực tiếp là SYN cookies + giới hạn tốc độ SYN.",
      "detail": "Cũng ở Tầng 4 còn có Port Scan (dò cổng mở — hoạt động trinh sát).",
      "wrongAnalysis": "Không nhầm SYN Flood (tầng 4) với ICMP Flood / Smurf (tầng 3).",
      "tip": "SYN Flood (L4, phá A) ↔ SYN cookies!"
    }
  },
  {
    "id": "NEW-610",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Tấn công Tầng 7: SQLi, XSS & Brute Force",
    "prompt": "Giải pháp chuyên chặn tấn công chèn mã độc vào web (SQL Injection, XSS) và bộ giải pháp chống Brute Force dò mật khẩu SSH/Web lần lượt là:",
    "options": [
      {
        "key": "a",
        "text": "WAF (Web Application Firewall) + kiểm tra đầu vào | MFA, fail2ban, SSH key, khóa tài khoản"
      },
      {
        "key": "b",
        "text": "Packet Filter ACL | DAI và Port Security"
      },
      {
        "key": "c",
        "text": "DHCP Snooping | SYN cookies"
      },
      {
        "key": "d",
        "text": "Tắt DTP | Đổi Native VLAN"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Tường lửa ứng dụng Web viết tắt 3 chữ W-A-F; chống dò mật khẩu liên tục trên Linux SSH có công cụ nổi tiếng 'fail2ban'!",
    "explanation": {
      "summary": "SQLi & XSS (L7) → WAF + lập trình kiểm tra đầu vào | Brute Force (L7) → MFA, SSH key, VPN, fail2ban, khóa tài khoản.",
      "detail": "Ngoài ra ở Tầng 7 còn có DNS Spoofing → phòng chống bằng DNSSEC và DoH/DoT.",
      "wrongAnalysis": "Packet Filter ACL ở L3–4 chỉ xem IP/Port, không đọc được chuỗi SQL độc hại trong HTTP!",
      "tip": "SQLi/XSS ↔ WAF | Brute Force ↔ MFA / fail2ban / SSH key!"
    }
  },
  {
    "id": "NEW-611",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "7 bước Cyber Kill Chain",
    "prompt": "Thứ tự ĐÚNG của 7 bước trong mô hình Cyber Kill Chain là:",
    "options": [
      {
        "key": "a",
        "text": "1. Trinh sát → 2. Vũ khí hóa → 3. Phát tán → 4. Khai thác → 5. Cài đặt → 6. Điều khiển (C&C) → 7. Hành động"
      },
      {
        "key": "b",
        "text": "1. Phát tán → 2. Trinh sát → 3. Vũ khí hóa → 4. Khai thác → 5. Cài đặt → 6. Hành động → 7. Điều khiển"
      },
      {
        "key": "c",
        "text": "1. Trinh sát → 2. Khai thác → 3. Vũ khí hóa → 4. Phát tán → 5. Điều khiển → 6. Cài đặt → 7. Hành động"
      },
      {
        "key": "d",
        "text": "1. Vũ khí hóa → 2. Trinh sát → 3. Cài đặt → 4. Khai thác → 5. Phát tán → 6. Điều khiển → 7. Hành động"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ như 1 vụ trộm: Soi nhà (Trinh sát) → Chế đồ (Vũ khí hóa) → Đưa vào (Phát tán) → Phá khóa (Khai thác) → Ở lại (Cài đặt) → Gọi chỉ huy (C&C) → Cuỗm đồ (Hành động)!",
    "explanation": {
      "summary": "Trinh sát → Vũ khí hóa → Phát tán → Khai thác → Cài đặt → Điều khiển (C&C) → Hành động.",
      "detail": "Mục tiêu của phòng thủ là cắt đứt chuỗi Kill Chain ở bước càng sớm càng tốt để ngăn kẻ tấn công đi tới bước 7.",
      "wrongAnalysis": "Hay nhầm thứ tự bước 4 (Khai thác lỗ hổng) và bước 5 (Cài đặt backdoor).",
      "tip": "Soi → Chế → Gửi → Khai thác → Cài cắm → C&C → Ra tay!"
    }
  },
  {
    "id": "NEW-612",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Các loại Firewall & DMZ",
    "prompt": "Loại tường lửa nào kết hợp lọc trạng thái (Stateful), nhận diện sâu ứng dụng/người dùng (L3–7) và tích hợp sẵn IPS; và vùng DMZ dùng để đặt các máy chủ nào?",
    "options": [
      {
        "key": "a",
        "text": "NGFW (Next-Generation Firewall) | DMZ đặt các máy chủ công khai (Web, Mail, DNS) tách biệt khỏi LAN nội bộ"
      },
      {
        "key": "b",
        "text": "Packet Filter ACL | DMZ đặt máy tính nhân viên kế toán và cơ sở dữ liệu nội bộ"
      },
      {
        "key": "c",
        "text": "WAF | DMZ chỉ dùng để đặt bộ chia Hub và máy in"
      },
      {
        "key": "d",
        "text": "Proxy L7 | DMZ là mạng Wi-Fi không mật khẩu"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Tường lửa 'thế hệ mới' viết tắt N-G-F-W; vùng đệm DMZ giống 'sân trước' đón khách ngoài Internet vào xem Web/Mail!",
    "explanation": {
      "summary": "NGFW (L3–7) = Stateful + nhận diện ứng dụng/người dùng + tích hợp IPS; DMZ đặt máy chủ công khai (Web, Mail, DNS) cách ly khỏi LAN nội bộ.",
      "detail": "Phân biệt các loại Firewall: Packet Filter (L3–4, không biết trạng thái), Stateful (L3–4, nhớ trạng thái kết nối), Proxy (L7, chậm), NGFW (L3–7 toàn diện), WAF (chuyên Web HTTP/HTTPS).",
      "wrongAnalysis": "Tuyệt đối không đặt máy chủ dữ liệu nội bộ nhạy cảm trực tiếp ra vùng DMZ!",
      "tip": "NGFW = L3–7 + IPS | DMZ = Vùng đệm Web/Mail/DNS công khai."
    }
  },
  {
    "id": "NEW-613",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "So sánh Firewall, IDS & IPS ⭐",
    "prompt": "Điểm khác biệt quan trọng nhất giữa IDS và IPS về vị trí lắp đặt, chức năng và ảnh hưởng khi bị lỗi là gì?",
    "options": [
      {
        "key": "a",
        "text": "IDS đặt SONG SONG (cổng SPAN/TAP), chỉ phát hiện & cảnh báo (lỗi không ảnh hưởng mạng) | IPS đặt NỐI TIẾP (inline), phát hiện & CHẶN NGAY (lỗi/chặn nhầm gây mất kết nối)"
      },
      {
        "key": "b",
        "text": "IDS đặt nối tiếp và tự động chặn gói; IPS đặt song song chỉ ghi log"
      },
      {
        "key": "c",
        "text": "Cả IDS và IPS đều không xem nội dung bên trong gói tin"
      },
      {
        "key": "d",
        "text": "IDS khi lỗi làm sập toàn mạng còn IPS không ảnh hưởng"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ví von: IDS = Camera gắn trên tường (song song, hỏng không tắc đường) | IPS = Vệ sĩ đứng chắn cửa (nối tiếp, chặn ngay nhưng chắn nhầm là tắc đường)!",
    "explanation": {
      "summary": "IDS = song song (SPAN/TAP), chỉ cảnh báo, lỗi không làm rớt mạng; IPS = nối tiếp (inline), phát hiện & chặn ngay, lỗi có thể gây mất kết nối.",
      "detail": "Phân biệt NIDS (giám sát mạng: Snort, Suricata) vs HIDS (cài trên máy chủ theo dõi log/file: Wazuh).",
      "wrongAnalysis": "Lỗi cực hay gặp: đảo ngược vị trí song song/nối tiếp giữa IDS và IPS!",
      "tip": "IDS = Detect (Song song — Camera) | IPS = Prevent (Nối tiếp — Vệ sĩ chặn)!"
    }
  },
  {
    "id": "NEW-614",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Signature vs Anomaly & False Positive/Negative",
    "prompt": "Phương pháp phát hiện nào KHÔNG phát hiện được tấn công zero-day (mới hoàn toàn); và giữa False Positive với False Negative, loại sai sót nào NGUY HIỂM HƠN?",
    "options": [
      {
        "key": "a",
        "text": "Signature-based không bắt được zero-day | False Negative (bỏ sót tấn công thật) nguy hiểm hơn False Positive (báo động nhầm)"
      },
      {
        "key": "b",
        "text": "Anomaly-based không bắt được zero-day | False Positive nguy hiểm hơn False Negative"
      },
      {
        "key": "c",
        "text": "Signature-based hay báo động nhầm nhất | Cả hai sai sót nguy hiểm như nhau"
      },
      {
        "key": "d",
        "text": "Cả hai phương pháp đều bắt được 100% zero-day không bao giờ sai"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Signature giống 'bảng truy nã tội phạm cũ' (chưa có ảnh thì không nhận ra!); còn 'trộm vào nhà mà chuông im re' là âm tính giả!",
    "explanation": {
      "summary": "Signature-based chính xác nhưng bó tay với zero-day (Anomaly-based bắt được cái mới nhưng nhiều báo nhầm); False Negative (bỏ sót tấn công thật) NGUY HIỂM HƠN False Positive.",
      "detail": "Thực tế các hệ thống hiện đại kết hợp cả Signature-based lẫn Anomaly-based để cân bằng độ chính xác.",
      "wrongAnalysis": "Hay hiểu nhầm 'Positive' là nguy hiểm hơn — nhớ: False Negative = có tấn công mà báo 'Không' (âm tính giả) → cực kỳ nguy hiểm!",
      "tip": "Signature = bó tay zero-day | False Negative (bỏ sót) NGUY HIỂM HƠN False Positive!"
    }
  },
  {
    "id": "NEW-615",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Backup 3-2-1 & 802.1X",
    "prompt": "Quy tắc sao lưu 3-2-1 chống Ransomware có nghĩa là gì, và chuẩn 802.1X / NAC dùng để làm gì?",
    "options": [
      {
        "key": "a",
        "text": "3 bản sao — trên 2 loại phương tiện khác nhau — 1 bản cất ở nơi khác (offsite) | 802.1X/NAC: xác thực thiết bị trước khi cho cắm vào mạng"
      },
      {
        "key": "b",
        "text": "3 mật khẩu — 2 tường lửa — 1 máy chủ | 802.1X: gắn thẻ VLAN trên cổng Trunk"
      },
      {
        "key": "c",
        "text": "Sao lưu 3 ngày/lần — 2 tiếng — 1 ổ cứng | 802.1X: chống vòng lặp STP"
      },
      {
        "key": "d",
        "text": "3 máy chủ — 2 bộ phát Wi-Fi — 1 Router | 802.1X: mã hóa Web HTTPS"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "3 bản sao, 2 phương tiện, 1 nơi khác (offsite)! Còn 802.1X kiểm soát truy cập ngay tại cổng mạng (Network Access Control)!",
    "explanation": {
      "summary": "Backup 3-2-1: 3 bản sao, 2 loại phương tiện, 1 bản offsite; 802.1X / NAC xác thực thiết bị/người dùng trước khi cấp quyền vào cổng mạng.",
      "detail": "Bảo vệ đường truyền còn có TLS (HTTPS), SSH thay Telnet, IPsec/SSL VPN.",
      "wrongAnalysis": "Không nhầm 802.1X (xác thực cổng LAN) với 802.1Q (VLAN Tag) hay 802.1D (STP).",
      "tip": "Backup 3-2-1 = 3 bản / 2 phương tiện / 1 offsite | 802.1X = NAC xác thực cổng."
    }
  },
  {
    "id": "NEW-616",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "NetFlow vs PCAP & Nguồn giám sát",
    "prompt": "So sánh hai nguồn dữ liệu giám sát mạng NetFlow (IPFIX/sFlow) và PCAP (Wireshark/tcpdump):",
    "options": [
      {
        "key": "a",
        "text": "NetFlow chỉ ghi siêu dữ liệu (ai nói chuyện với ai, cổng nào, bao nhiêu byte — KHÔNG có nội dung) | PCAP bắt toàn bộ nội dung gói tin nên rất tốn dung lượng"
      },
      {
        "key": "b",
        "text": "NetFlow ghi toàn bộ nội dung mật khẩu; PCAP chỉ ghi tổng số byte"
      },
      {
        "key": "c",
        "text": "SNMP bắt toàn bộ nội dung gói tin; PCAP chỉ đo tải CPU"
      },
      {
        "key": "d",
        "text": "Cả NetFlow và PCAP đều là phần mềm tường lửa chặn DDoS"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ví von: NetFlow giống 'hóa đơn cước điện thoại' (không biết nói gì), còn PCAP là 'file ghi âm trọn cuộc gọi'!",
    "explanation": {
      "summary": "NetFlow/IPFIX/sFlow lưu metadata lưu lượng (nhẹ, không nội dung); PCAP bắt full gói tin (điều tra sâu, tốn ổ cứng); SNMP theo dõi CPU/băng thông.",
      "detail": "Các nguồn dữ liệu giám sát khác: Syslog / Windows Event Log, Log Firewall/IDS/VPN, Agent EDR/HIDS (tiến trình lạ, tệp bị đổi).",
      "wrongAnalysis": "NetFlow KHÔNG chứa nội dung (payload) của gói tin!",
      "tip": "NetFlow = Hóa đơn cước (không nội dung) | PCAP = Ghi âm full gói tin!"
    }
  },
  {
    "id": "NEW-617",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Hệ thống SIEM & 6 bước NSM",
    "prompt": "Sức mạnh lớn nhất của nền tảng SIEM (Wazuh, ELK, Splunk, QRadar, Microsoft Sentinel) là gì?",
    "options": [
      {
        "key": "a",
        "text": "Thu thập log tập trung, chuẩn hóa và TƯƠNG QUAN SỰ KIỆN (ghép các log rời rạc để lộ ra tấn công như >20 lần login sai rồi 1 lần đúng)"
      },
      {
        "key": "b",
        "text": "Thay thế hoàn toàn Switch và Router trong hạ tầng mạng"
      },
      {
        "key": "c",
        "text": "Tự động cấp địa chỉ IP thay cho DHCP Server"
      },
      {
        "key": "d",
        "text": "Chỉ dùng để nén ảnh trên Web Server"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Một dòng log lẻ có thể vô hại, nhưng khi SIEM 'ghép nối nhiều sự kiện lại với nhau' thì lộ ngay cuộc tấn công!",
    "explanation": {
      "summary": "Sức mạnh cốt lõi của SIEM là gom log tập trung, chuẩn hóa và TƯƠNG QUAN SỰ KIỆN (Event Correlation).",
      "detail": "6 bước kiến trúc giám sát: 1. Thu thập → 2. Chuẩn hóa → 3. Lưu trữ & đánh chỉ mục → 4. Tương quan & phân tích → 5. Cảnh báo & bảng điều khiển → 6. Điều tra & ứng phó.",
      "wrongAnalysis": "SIEM là nền tảng phân tích & cảnh báo (Detection), không phải thiết bị định tuyến/chuyển mạch.",
      "tip": "SIEM = Gom log + Chuẩn hóa + TƯƠNG QUAN SỰ KIỆN!"
    }
  },
  {
    "id": "NEW-618",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Trung tâm SOC (Tier 1, 2, 3)",
    "prompt": "Trong Trung tâm Điều hành An ninh mạng (SOC 24/7 = Con người + Quy trình + Công nghệ), nhiệm vụ của Tier 1, Tier 2 và Tier 3 lần lượt là:",
    "options": [
      {
        "key": "a",
        "text": "Tier 1: lọc cảnh báo, loại báo nhầm | Tier 2: điều tra sâu, khoanh vùng phạm vi | Tier 3: chuyên gia săn mối đe dọa (Threat Hunting), phân tích mã độc, viết luật mới"
      },
      {
        "key": "b",
        "text": "Tier 1: viết luật mới & phân tích mã độc | Tier 3: chỉ trực điện thoại"
      },
      {
        "key": "c",
        "text": "Tier 1: kéo dây cáp | Tier 2: cài Windows | Tier 3: trực cổng bảo vệ"
      },
      {
        "key": "d",
        "text": "Cả 3 Tier làm công việc giống hệt nhau, chỉ khác ca làm việc"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cấp độ chuyên môn tăng dần từ 1 → 2 → 3: Lọc thô → Điều tra sâu → Săn chủ động & mổ xẻ mã độc!",
    "explanation": {
      "summary": "SOC Tier 1 (phân loại, lọc false positive) → Tier 2 (điều tra sâu, đề xuất ngăn chặn) → Tier 3 (Threat Hunting, phân tích mã độc, viết luật).",
      "detail": "Doanh nghiệp không tự dựng SOC nội bộ có thể thuê ngoài dịch vụ Managed SOC / MSSP.",
      "wrongAnalysis": "Threat Hunting (săn tìm mối đe dọa chủ động) thuộc Tier 3 cao nhất, không phải Tier 1.",
      "tip": "SOC: Tier 1 (Lọc) → Tier 2 (Điều tra) → Tier 3 (Chuyên gia Threat Hunting)."
    }
  },
  {
    "id": "NEW-619",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "Chỉ số MTTD & MTTR",
    "prompt": "Hai chỉ số giám sát an ninh mạng cốt lõi MTTD và MTTR viết tắt của gì, và mục tiêu tối ưu là càng ngắn hay càng dài?",
    "options": [
      {
        "key": "a",
        "text": "MTTD: Thời gian trung bình phát hiện | MTTR: Thời gian trung bình ứng phó — cả hai CÀNG NGẮN thiệt hại càng nhỏ"
      },
      {
        "key": "b",
        "text": "MTTD: Thời gian sao lưu | MTTR: Thời gian mã hóa — cả hai càng dài càng tốt"
      },
      {
        "key": "c",
        "text": "MTTD: Băng thông tối đa | MTTR: Độ trễ cáp quang — MTTD càng dài càng tốt"
      },
      {
        "key": "d",
        "text": "MTTD: Số lượng Firewall | MTTR: Số lượng IDS — không liên quan thời gian"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "D = Detect (Phát hiện), R = Respond (Ứng phó) — phát hiện và xử lý trộm càng nhanh thì mất càng ít!",
    "explanation": {
      "summary": "MTTD (Mean Time to Detect) và MTTR (Mean Time to Respond) càng NGẮN thì thiệt hại từ sự cố càng nhỏ.",
      "detail": "Đây là 2 thước đo hiệu quả quan trọng nhất của hệ thống NSM/SIEM/SOC.",
      "wrongAnalysis": "Đừng nhầm với 'Time to compromise' (thời gian kẻ xấu phá được tường phòng thủ — cái đó mới cần kéo DÀI!).",
      "tip": "MTTD (Phát hiện) & MTTR (Ứng phó) → CÀNG NGẮN CÀNG TỐT!"
    }
  },
  {
    "id": "NEW-620",
    "chapter": "6",
    "source": "new",
    "lang": "vi",
    "type": "single",
    "topic": "4 bước Ứng phó sự cố",
    "prompt": "Thứ tự ĐÚNG của quy trình 4 bước Ứng phó sự cố an ninh mạng là:",
    "options": [
      {
        "key": "a",
        "text": "1. Chuẩn bị → 2. Phát hiện & phân tích → 3. Ngăn chặn, loại bỏ & khôi phục → 4. Hoạt động sau sự cố (rút kinh nghiệm)"
      },
      {
        "key": "b",
        "text": "1. Phát hiện → 2. Chuẩn bị → 3. Rút kinh nghiệm → 4. Ngăn chặn"
      },
      {
        "key": "c",
        "text": "1. Khôi phục backup → 2. Phát hiện → 3. Xóa sạch log → 4. Chuẩn bị"
      },
      {
        "key": "d",
        "text": "1. Chuẩn bị → 2. Khôi phục → 3. Phát hiện → 4. Tắt máy chủ"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Phải chuẩn bị kế hoạch/backup trước sự cố → khi xảy ra thì phát hiện & phân tích → cô lập, dọn mã độc, khôi phục → cuối cùng rút kinh nghiệm!",
    "explanation": {
      "summary": "1. Chuẩn bị → 2. Phát hiện & phân tích → 3. Ngăn chặn, loại bỏ & khôi phục → 4. Hoạt động sau sự cố.",
      "detail": "Trong bước 3: cô lập máy nhiễm (ngăn chặn), xóa mã độc & vá lỗ hổng (loại bỏ), rồi mới khôi phục dữ liệu từ bản sao lưu sạch.",
      "wrongAnalysis": "Tuyệt đối không xóa log khi xảy ra sự cố (log là bằng chứng điều tra quan trọng)!",
      "tip": "Chuẩn bị → Phát hiện → Ngăn/Xóa/Khôi phục → Rút kinh nghiệm."
    }
  }
];
