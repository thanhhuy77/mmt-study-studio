// 384 MCQ Moodle bank questions with hints & language tags
window.MMT_BANK = [
  {
    "id": "BANK-13",
    "rawId": 13,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Tầng nào cung cấp các phương tiện để người sử dụng có thể truy nhập được vào môi trường OSI và cung cấp các dịch vụ thông tin phân tán",
    "options": [
      {
        "key": "a",
        "text": "Transport"
      },
      {
        "key": "b",
        "text": "Application"
      },
      {
        "key": "c",
        "text": "Session"
      },
      {
        "key": "d",
        "text": "Presentation"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP."
  },
  {
    "id": "BANK-14",
    "rawId": 14,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Tầng hai trong mô hình OSI tách luồng bit từ Tầng vật lý chuyển lên thành",
    "options": [
      {
        "key": "a",
        "text": "PSU"
      },
      {
        "key": "b",
        "text": "Frame"
      },
      {
        "key": "c",
        "text": "Packet"
      },
      {
        "key": "d",
        "text": "Segment"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP. Mẹo liên quan: Nhớ chuỗi PDU từ tầng 4 xuống tầng 1 theo câu thần chú 'Some People Fear Birthdays': Segment (L4) → Packet (L3) → Frame (L2) → Bit (L1)."
  },
  {
    "id": "BANK-15",
    "rawId": 15,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Nếu như một loại mã hóa dữ liệu nào đó được dùng cho các mục đích an toàn thì tầng nào trong OSI có chức năng mã hóa:",
    "options": [
      {
        "key": "a",
        "text": "Session"
      },
      {
        "key": "b",
        "text": "Transport"
      },
      {
        "key": "c",
        "text": "Application"
      },
      {
        "key": "d",
        "text": "Presentation"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP."
  },
  {
    "id": "BANK-16",
    "rawId": 16,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Kích thước nhỏ nhất của UDP header là",
    "options": [
      {
        "key": "a",
        "text": "16bytes"
      },
      {
        "key": "b",
        "text": "32bytes"
      },
      {
        "key": "c",
        "text": "20bytes"
      },
      {
        "key": "d",
        "text": "8bytes"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Nhớ bảng kích thước Header kinh điển: UDP = 8B cố định | TCP = 20B (tối đa 60B) | IPv4 = 20B (tối đa 60B) | IPv6 = 40B cố định."
  },
  {
    "id": "BANK-17",
    "rawId": 17,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Sự biến đổi dữ liệu thành các xung điện xảy ra tại lớp nào của OSI:",
    "options": [
      {
        "key": "a",
        "text": "Session"
      },
      {
        "key": "b",
        "text": "Physical"
      },
      {
        "key": "c",
        "text": "Transport"
      },
      {
        "key": "d",
        "text": "Application"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP."
  },
  {
    "id": "BANK-18",
    "rawId": 18,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Mức nào trong OSI thực hiện đảm bảo truyền toàn bộ dữ liệu từ máy nguồn đến máy đích",
    "options": [
      {
        "key": "a",
        "text": "Session"
      },
      {
        "key": "b",
        "text": "Physical"
      },
      {
        "key": "c",
        "text": "Application"
      },
      {
        "key": "d",
        "text": "Transport"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP."
  },
  {
    "id": "BANK-19",
    "rawId": 19,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Card giao diện mạng thực hiện chức năng chủ yếu tại tầng nào của mô hình OSI",
    "options": [
      {
        "key": "a",
        "text": "Transport"
      },
      {
        "key": "b",
        "text": "Session"
      },
      {
        "key": "c",
        "text": "Physical"
      },
      {
        "key": "d",
        "text": "Datalink"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP. Mẹo liên quan: Nhớ bộ 3 thiết bị tầng 2 Data Link: Switch – Bridge – NIC (Card mạng) vì cả 3 đều làm việc trực tiếp với Frame và địa chỉ MAC."
  },
  {
    "id": "BANK-20",
    "rawId": 20,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Mức nào trong OSI tương ứng với mức IP trong TCP/IP:",
    "options": [
      {
        "key": "a",
        "text": "Session"
      },
      {
        "key": "b",
        "text": "Physical"
      },
      {
        "key": "c",
        "text": "Transport"
      },
      {
        "key": "d",
        "text": "Network"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP. Mẹo liên quan: Mức IP = Tầng Internet (TCP/IP) = Tầng Network (Tầng 3 OSI). Cứ thấy IP hay định tuyến → Network."
  },
  {
    "id": "BANK-21",
    "rawId": 21,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "FDM (frequency-division multiplexing) được dùng trong truyền tín hiệu nào?",
    "options": [
      {
        "key": "a",
        "text": "Electric"
      },
      {
        "key": "b",
        "text": "Analog"
      },
      {
        "key": "c",
        "text": "Satellite"
      },
      {
        "key": "d",
        "text": "Digital"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Nhớ cặp đôi vàng: FDM (Frequency/Tần số) ↔ Analog | TDM (Time/Thời gian) ↔ Digital."
  },
  {
    "id": "BANK-22",
    "rawId": 22,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Kích thước lớn nhất của IPv4 header là",
    "options": [
      {
        "key": "a",
        "text": "20bytes"
      },
      {
        "key": "b",
        "text": "60bytes"
      },
      {
        "key": "c",
        "text": "16bytes"
      },
      {
        "key": "d",
        "text": "32bytes"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Đọc kỹ chữ 'nhỏ nhất' hay 'lớn nhất': IPv4 & TCP đều có Min = 20 bytes, Max = 60 bytes (IHL/Data Offset 4 bit: từ 5×4=20 đến 15×4=60)."
  },
  {
    "id": "BANK-23",
    "rawId": 23,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Kích thước của TCP header là",
    "options": [
      {
        "key": "a",
        "text": "16bytes"
      },
      {
        "key": "b",
        "text": "8bytes"
      },
      {
        "key": "c",
        "text": "20bytes"
      },
      {
        "key": "d",
        "text": "32bytes"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: TCP giàu tính năng nên header chuẩn = 20 bytes (gấp 2.5 lần UDP = 8 bytes)."
  },
  {
    "id": "BANK-24",
    "rawId": 24,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "Địa chỉ MAC nào là đúng?",
    "options": [
      {
        "key": "a",
        "text": "AD-ED-5C-DF-5A-97"
      },
      {
        "key": "b",
        "text": "AQ-ED-5C-DF-5A-97"
      },
      {
        "key": "c",
        "text": "AC-ED-5C-DF-5A-97"
      },
      {
        "key": "d",
        "text": "AS-ED-5C-DF-5A-97"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm. Mẹo liên quan: Kiểm tra MAC chuẩn: (1) Đủ 12 ký tự chỉ gồm 0–9, A–F; (2) Ký tự thứ 2 phải là số CHẴN (`0, 2, 4, 6, 8, A, C, E`) để đảm bảo là MAC Unicast."
  },
  {
    "id": "BANK-25",
    "rawId": 25,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Đơn vị nào chỉ tốc độ truyền dẫn dữ liệu?",
    "options": [
      {
        "key": "a",
        "text": "Kb"
      },
      {
        "key": "b",
        "text": "Kbps"
      },
      {
        "key": "c",
        "text": "Mb"
      },
      {
        "key": "d",
        "text": "KB"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Muốn là đơn vị TỐC ĐỘ truyền dẫn phải có chữ `ps` (per second) hoặc `/s` ở cuối (bps, Kbps, Mbps, Gbps)."
  },
  {
    "id": "BANK-26",
    "rawId": 26,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Tốc độ truyền dẫn dữ liệu 1Mbps có nghĩa gì?",
    "options": [
      {
        "key": "a",
        "text": "Trong 1 giây truyền được 1000byte dữ liệu"
      },
      {
        "key": "b",
        "text": "Trong 1 giây truyền được 1Megabyte dữ liệu"
      },
      {
        "key": "c",
        "text": "Trong 1 giây truyền được 1000byte dữ liệu"
      },
      {
        "key": "d",
        "text": "Trong 1 giây truyền được 1000bit dữ liệu"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": "Key Moodle: `Trong 1 giây truyền được 1000bit dữ liệu` *(Đề gõ nhầm `1Mbps` thay vì `1Kbps`; đúng kỹ thuật `1Mbps = 1.000.000 bit/s`)*.",
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay."
  },
  {
    "id": "BANK-27",
    "rawId": 27,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Tốc độ truyền dẫn dữ liệu 2Kbps có nghĩa gì?",
    "options": [
      {
        "key": "a",
        "text": "Trong 1 giây truyền được 2*1024bit dữ liệu"
      },
      {
        "key": "b",
        "text": "Trong 1 giây truyền được 2*1000byte dữ liệu"
      },
      {
        "key": "c",
        "text": "Trong 1 giây truyền được 2*1024byte dữ liệu"
      },
      {
        "key": "d",
        "text": "Trong 1 giây truyền được 2*1000bit dữ liệu"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Tốc độ truyền mạng (bps, Kbps, Mbps) luôn nhớ 2 chữ: 'BIT' và '1000' (không dùng Byte, không dùng 1024)."
  },
  {
    "id": "BANK-28",
    "rawId": 28,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Có các dạng delay nào trong packet-switching?",
    "options": [
      {
        "key": "a",
        "text": "Processing, Delay, Transmission, Propagation"
      },
      {
        "key": "b",
        "text": "Processing, Lineing, Transmission, Propagation"
      },
      {
        "key": "c",
        "text": "Processing, Waiting, Transmission, Propagation"
      },
      {
        "key": "d",
        "text": "Processing, Queueing, Transmission, Propagation"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Nhớ bộ 4 độ trễ theo thứ tự gói tin đi qua Router: Xử lý (Processing) → Xếp hàng (Queueing) → Đẩy lên dây (Transmission) → Chạy trên dây (Propagation)."
  },
  {
    "id": "BANK-29",
    "rawId": 29,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Thời gian cần để chuyển tất cả các packet lên liên kết là dạng delay nào trong packet-switching?",
    "options": [
      {
        "key": "a",
        "text": "Transmission"
      },
      {
        "key": "b",
        "text": "Propagation"
      },
      {
        "key": "c",
        "text": "Queueing"
      },
      {
        "key": "d",
        "text": "Processing"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay."
  },
  {
    "id": "BANK-30",
    "rawId": 30,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Thời gian cần để truyền dữ liệu từ điểm bắt đầu của liên kết đến Router tiếp theo là dạng delay nào trong packet-switching?",
    "options": [
      {
        "key": "a",
        "text": "Transmission"
      },
      {
        "key": "b",
        "text": "Propagation"
      },
      {
        "key": "c",
        "text": "Processing"
      },
      {
        "key": "d",
        "text": "Queueing"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay."
  },
  {
    "id": "BANK-31",
    "rawId": 31,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Kỹ thuật dồn kênh nào có thể được sử dụng để truyền các kênh có băng thông không bằng nhau",
    "options": [
      {
        "key": "a",
        "text": "TDM (time-division multiplexing)"
      },
      {
        "key": "b",
        "text": "TDM & FDM"
      },
      {
        "key": "c",
        "text": "None of of all"
      },
      {
        "key": "d",
        "text": "FDM (frequency-division multiplexing)"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Trong nhóm 3 câu TDM/FDM liên tiếp (Q31–Q33): Băng thông không bằng nhau → TDM; Mạng điện thoại (truyền thống) → FDM; Tín hiệu số → TDM."
  },
  {
    "id": "BANK-32",
    "rawId": 32,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Trong mạng điện thoại, kỹ thuật dồn kênh nào được dùng?",
    "options": [
      {
        "key": "a",
        "text": "None of of all"
      },
      {
        "key": "b",
        "text": "TDM & FDM"
      },
      {
        "key": "c",
        "text": "FDM (frequency-division multiplexing)"
      },
      {
        "key": "d",
        "text": "TDM (time-division multiplexing)"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Nhớ bộ đôi kinh điển trong giáo trình cơ sở: Mạng điện thoại truyền thống / tín hiệu Analog → FDM; Tín hiệu số (Digital) → TDM."
  },
  {
    "id": "BANK-33",
    "rawId": 33,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Kỹ thuật dồn kênh nào được dùng truyền tín hiệu số",
    "options": [
      {
        "key": "a",
        "text": "TDM (time-division multiplexing)"
      },
      {
        "key": "b",
        "text": "TDM & FDM"
      },
      {
        "key": "c",
        "text": "FDM (frequency-division multiplexing)"
      },
      {
        "key": "d",
        "text": "None of of all"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Tín hiệu SỐ (Digital) ↔ chia khe THỜI GIAN (TDM); Tín hiệu TƯƠNG TỰ (Analog) ↔ chia dải TẦN SỐ (FDM)."
  },
  {
    "id": "BANK-34",
    "rawId": 34,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Chi phí lắp đặt thấp hơn và dễ vận hành hơn các sơ đồ mạng khác là mạng",
    "options": [
      {
        "key": "a",
        "text": "Bus"
      },
      {
        "key": "b",
        "text": "Mesh"
      },
      {
        "key": "c",
        "text": "Start"
      },
      {
        "key": "d",
        "text": "Ring"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Nhớ nhanh 3 từ khóa đồ hình: Rẻ nhất, ít dây nhất = Bus | Mỗi máy 1 dây riêng về trung tâm = Star | Dự phòng/chịu lỗi cao nhất = Mesh."
  },
  {
    "id": "BANK-35",
    "rawId": 35,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Đồ hình mạng nào mà các thiết bị kết nối mạng có một đường kết nối riêng lẻ",
    "options": [
      {
        "key": "a",
        "text": "Ring"
      },
      {
        "key": "b",
        "text": "Bus"
      },
      {
        "key": "c",
        "text": "Start"
      },
      {
        "key": "d",
        "text": "Mesh"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Mỗi thiết bị có 'một đường kết nối riêng lẻ' (về Switch/Hub trung tâm) → Star (chú ý đề thi hay gõ dư chữ t thành 'Start')."
  },
  {
    "id": "BANK-36",
    "rawId": 36,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Đồ hình mạng nào có khả năng tăng tính dự phòng cho hệ thống",
    "options": [
      {
        "key": "a",
        "text": "Bus"
      },
      {
        "key": "b",
        "text": "Start"
      },
      {
        "key": "c",
        "text": "Mesh"
      },
      {
        "key": "d",
        "text": "Ring"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Thấy 'tính dự phòng', 'nhiều đường đi thay thế', 'độ tin cậy cao nhất' → chốt ngay Mesh (Lưới)."
  },
  {
    "id": "BANK-37",
    "rawId": 37,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Công cụ nào dùng để kiểm tra một host đang hoạt động hay không?",
    "options": [
      {
        "key": "a",
        "text": "ping"
      },
      {
        "key": "b",
        "text": "nslookup"
      },
      {
        "key": "c",
        "text": "tracert"
      },
      {
        "key": "d",
        "text": "route"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Kiểm tra host còn sống hay chết → `ping`. Xem từng bước/chặng (hops) đi qua → `tracert`. Tra DNS → `nslookup`."
  },
  {
    "id": "BANK-38",
    "rawId": 38,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Công cụ nào dùng để hiện thị các bước (hops) để gói tin từ máy tính của bạn tới máy đích?",
    "options": [
      {
        "key": "a",
        "text": "nslookup"
      },
      {
        "key": "b",
        "text": "tracert"
      },
      {
        "key": "c",
        "text": "route"
      },
      {
        "key": "d",
        "text": "ping"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Thấy từ khóa 'các bước (hops)' hoặc 'đường đi qua các router tới đích' → chọn ngay `tracert`."
  },
  {
    "id": "BANK-39",
    "rawId": 39,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Thiết bị mạng nào hoạt động ở layer Network trong mô hình OSI",
    "options": [
      {
        "key": "a",
        "text": "Hub"
      },
      {
        "key": "b",
        "text": "Switch"
      },
      {
        "key": "c",
        "text": "Router"
      },
      {
        "key": "d",
        "text": "Repeater"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: Nhớ bảng phân tầng thiết bị: L1 = Hub/Repeater | L2 = Switch/Bridge | L3 = Router."
  },
  {
    "id": "BANK-40",
    "rawId": 40,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Thiết bị mạng nào hoạt động ở layer 2 trong mô hình TCP/IP",
    "options": [
      {
        "key": "a",
        "text": "Router"
      },
      {
        "key": "b",
        "text": "Switch"
      },
      {
        "key": "c",
        "text": "Hub"
      },
      {
        "key": "d",
        "text": "Repeater"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: Hễ hỏi thiết bị Layer 2 (tầng 2) → chọn ngay Switch (hoặc Bridge nếu có)."
  },
  {
    "id": "BANK-41",
    "rawId": 41,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Email và FTP hoạt động ở layer nào trong mô hình OSI?",
    "options": [
      {
        "key": "a",
        "text": "Session"
      },
      {
        "key": "b",
        "text": "Transport"
      },
      {
        "key": "c",
        "text": "Application"
      },
      {
        "key": "d",
        "text": "Physical"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP."
  },
  {
    "id": "BANK-42",
    "rawId": 42,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "Địa chỉ MAC có bao nhiêu bit",
    "options": [
      {
        "key": "a",
        "text": "48"
      },
      {
        "key": "b",
        "text": "32"
      },
      {
        "key": "c",
        "text": "16"
      },
      {
        "key": "d",
        "text": "64"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm. Mẹo liên quan: Nhớ nhanh độ dài các địa chỉ kinh điển: Port = 16 bit | IPv4 = 32 bit | MAC = 48 bit | IPv6 = 128 bit."
  },
  {
    "id": "BANK-43",
    "rawId": 43,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Điều gì được yêu cầu phải thực hiện trước khi TCP bắt đầu gửi các segment",
    "options": [
      {
        "key": "a",
        "text": "Chỉ số port được thống nhất trước giữa máy gửi và máy nhận"
      },
      {
        "key": "b",
        "text": "Đánh số tuần tự vào các segment"
      },
      {
        "key": "c",
        "text": "Three-way handshake"
      },
      {
        "key": "d",
        "text": "Chỉ số báo nhận của các segment"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)!"
  },
  {
    "id": "BANK-44",
    "rawId": 44,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Câu nào sau đây mô tả thứ tự đúng của dữ liệu được đóng gói?",
    "options": [
      {
        "key": "a",
        "text": "User datagrams, session, segments, packet, frames,  bits"
      },
      {
        "key": "b",
        "text": "User datagrams, packets, segments, frames,  bits"
      },
      {
        "key": "c",
        "text": "User datagrams, segments, packets, frames,  bits"
      },
      {
        "key": "d",
        "text": "User datagrams, packets, segments, session, frames,  bits"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP. Mẹo liên quan: Chiều đóng gói (từ trên xuống): Data → Segment (L4) → Packet (L3) → Frame (L2) → Bit (L1). Segment luôn đứng trước Packet!"
  },
  {
    "id": "BANK-45",
    "rawId": 45,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "Câu nào sau đây là mô tả đúng khi switch nhận vào gói tin ARP request",
    "options": [
      {
        "key": "a",
        "text": "Switch chỉ chuyển tiếp gói ARP request đến cổng kết nối với máy đích"
      },
      {
        "key": "b",
        "text": "Địa chỉ MAC đích trong frame là FF-FF-FF-FF-FF-FF"
      },
      {
        "key": "c",
        "text": "Địa chỉ MAC nguồn trong frame là FF-FF-FF-FF-FF-FF"
      },
      {
        "key": "d",
        "text": "Switch sẽ trực tiếp trả lời gói ARP reply"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: ARP Request = 'Hỏi cả làng' → MAC ĐÍCH là Broadcast `FF-FF-FF-FF-FF-FF`, còn ARP Reply = 'Trả lời riêng' (Unicast)."
  },
  {
    "id": "BANK-46",
    "rawId": 46,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "Giao thức nào phân giải địa chỉ IP thành MAC?",
    "options": [
      {
        "key": "a",
        "text": "TCP"
      },
      {
        "key": "b",
        "text": "IP"
      },
      {
        "key": "c",
        "text": "ARP"
      },
      {
        "key": "d",
        "text": "RARP"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Biết IP tìm MAC → **ARP** (xuôi). Biết MAC tìm IP → **RARP** (Reverse = ngược)."
  },
  {
    "id": "BANK-47",
    "rawId": 47,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Giao thức nào hoạt động ở tầng Transport?",
    "options": [
      {
        "key": "a",
        "text": "IP & ICMP"
      },
      {
        "key": "b",
        "text": "UDP & IP"
      },
      {
        "key": "c",
        "text": "TCP & UDP"
      },
      {
        "key": "d",
        "text": "ICMP & ARP"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)!"
  },
  {
    "id": "BANK-48",
    "rawId": 48,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Giao thức nào được dùng trong công cụ ping để quản lý các thông báo kết nối mạng",
    "options": [
      {
        "key": "a",
        "text": "ICMP"
      },
      {
        "key": "b",
        "text": "TCP"
      },
      {
        "key": "c",
        "text": "UDP"
      },
      {
        "key": "d",
        "text": "IP"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Thấy `ping`, `tracert`, hoặc 'thông báo điều khiển/báo lỗi mạng' → chọn ngay **ICMP**."
  },
  {
    "id": "BANK-49",
    "rawId": 49,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Cờ nào được bật khi một client gửi yêu cầu kết nối TCP đến Server",
    "options": [
      {
        "key": "a",
        "text": "FIN"
      },
      {
        "key": "b",
        "text": "START"
      },
      {
        "key": "c",
        "text": "SYN"
      },
      {
        "key": "d",
        "text": "ACK"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Mở kết nối TCP = **SYN** (Bước 1) | Xác nhận = **ACK** | Đóng kết nối = **FIN** | Ngắt đột ngột = **RST**."
  },
  {
    "id": "BANK-50",
    "rawId": 50,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Giao thức nào được dùng để thực hiện các kết nối tin cậy",
    "options": [
      {
        "key": "a",
        "text": "ICMP"
      },
      {
        "key": "b",
        "text": "TCP"
      },
      {
        "key": "c",
        "text": "IP"
      },
      {
        "key": "d",
        "text": "UDP"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Kết nối TIN CẬY (reliable, có báo nhận ACK) = **TCP** | Nhanh, không tin cậy, thời gian thực = **UDP**."
  },
  {
    "id": "BANK-51",
    "rawId": 51,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Giao thức nào được dùng để thực hiện truyền dữ liệu lớn cần đảm bảo thời gian thực",
    "options": [
      {
        "key": "a",
        "text": "TCP"
      },
      {
        "key": "b",
        "text": "ICMP"
      },
      {
        "key": "c",
        "text": "IP"
      },
      {
        "key": "d",
        "text": "UDP"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Thấy 'thời gian thực (real-time)', 'thoại (Voice/VoIP)', 'video trực tuyến', 'tốc độ nhanh, chấp nhận mất ít gói' → chọn **UDP**."
  },
  {
    "id": "BANK-52",
    "rawId": 52,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Kích thước của UDP header là",
    "options": [
      {
        "key": "a",
        "text": "20bytes"
      },
      {
        "key": "b",
        "text": "16bytes"
      },
      {
        "key": "c",
        "text": "32bytes"
      },
      {
        "key": "d",
        "text": "8bytes"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Nhớ bảng kích thước Header kinh điển: UDP = 8B cố định | TCP = 20B (tối đa 60B) | IPv4 = 20B (tối đa 60B) | IPv6 = 40B cố định."
  },
  {
    "id": "BANK-53",
    "rawId": 53,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "Giao thức nào được sử dụng để tìm địa chỉ MAC cho thiết bị mạng cục bộ?",
    "options": [
      {
        "key": "a",
        "text": "IP"
      },
      {
        "key": "b",
        "text": "ARP"
      },
      {
        "key": "c",
        "text": "DNS"
      },
      {
        "key": "d",
        "text": "ICMP"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Biết IP tìm MAC → **ARP** (xuôi). Biết MAC tìm IP → **RARP** (Reverse = ngược)."
  },
  {
    "id": "BANK-54",
    "rawId": 54,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Cable gì?",
    "options": [
      {
        "key": "a",
        "text": "coxial"
      },
      {
        "key": "b",
        "text": "fiber"
      },
      {
        "key": "c",
        "text": "twisted pair"
      },
      {
        "key": "d",
        "text": "thinnet"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [
      "img_155.png"
    ],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Thấy hình cáp có 1 lõi đồng to ở giữa + lớp nhựa trắng + lớp lưới kim loại bọc ngoài → chọn ngay **coaxial** (đề hay gõ nhầm là `coxial`)."
  },
  {
    "id": "BANK-55",
    "rawId": 55,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "Địa chỉ đích nào sẽ được Host_A sử dụng để gửi dữ liệu đến máy chủ HTTPS như trong hình bên dưới?",
    "options": [
      {
        "key": "a",
        "text": "The IP address of the switch, MAC address of RouterA’s Fa0/0"
      },
      {
        "key": "b",
        "text": "The IP address of the HTTPS server, MAC address of RouterA’s Fa0/0"
      },
      {
        "key": "c",
        "text": "The MAC address of the remote switch, IP address of the HTTPS server"
      },
      {
        "key": "d",
        "text": "The IP address of the HTTPS server, IP address of the switch"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [
      "img_159.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Đi KHÁC MẠNG qua Router: **IP đích = Đích cuối cùng (Server)** | **MAC đích = Cổng Gateway gần nhất (RouterA Fa0/0)**."
  },
  {
    "id": "BANK-56",
    "rawId": 56,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Cable gì?",
    "options": [
      {
        "key": "a",
        "text": "fiber"
      },
      {
        "key": "b",
        "text": "twisted pair"
      },
      {
        "key": "c",
        "text": "thinnet"
      },
      {
        "key": "d",
        "text": "coxial"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [
      "img_163.png"
    ],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay."
  },
  {
    "id": "BANK-57",
    "rawId": 57,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Tiện ích nào sau đây xác định đường đi của gói tin từ nguồn tới đích",
    "options": [
      {
        "key": "a",
        "text": "telnet"
      },
      {
        "key": "b",
        "text": "ssh"
      },
      {
        "key": "c",
        "text": "nslookup"
      },
      {
        "key": "d",
        "text": "ping"
      },
      {
        "key": "e",
        "text": "tracert"
      }
    ],
    "correctKeys": [
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Thấy từ khóa 'các bước (hops)' hoặc 'đường đi qua các router tới đích' → chọn ngay `tracert`."
  },
  {
    "id": "BANK-58",
    "rawId": 58,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "Trong Token bus, vòng tròn logic được thiết lập bởi các trạm",
    "options": [
      {
        "key": "a",
        "text": "Các trạm có nhu cầu nhận dữ liệu"
      },
      {
        "key": "b",
        "text": "Tất cả các trạm trên mạng"
      },
      {
        "key": "c",
        "text": "Các trạm có nhu cầu truyền dữ liệu"
      },
      {
        "key": "d",
        "text": "Các trạm trung chuyển dữ liệu"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm. Mẹo liên quan: Token (thẻ bài) là 'giấy phép ĐƯỢC QUYỀN TRUYỀN' → vòng logic trong Token Bus lập bởi các trạm có nhu cầu **truyền dữ liệu**."
  },
  {
    "id": "BANK-59",
    "rawId": 59,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Các thiết bị này nối bằng kiểu nối cable gì?",
    "options": [
      {
        "key": "a",
        "text": "cross"
      },
      {
        "key": "b",
        "text": "rollover"
      },
      {
        "key": "c",
        "text": "straight"
      },
      {
        "key": "d",
        "text": "twisted"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [
      "img_167.png"
    ],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay."
  },
  {
    "id": "BANK-60",
    "rawId": 60,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Hai đầu nối này trong kiểu nối cable gì?",
    "options": [
      {
        "key": "a",
        "text": "straight"
      },
      {
        "key": "b",
        "text": "cross"
      },
      {
        "key": "c",
        "text": "twisted"
      },
      {
        "key": "d",
        "text": "rollover"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [
      "img_171.png"
    ],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay."
  },
  {
    "id": "BANK-61",
    "rawId": 61,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Hai đầu nối này trong kiểu nối cable gì?",
    "options": [
      {
        "key": "a",
        "text": "cross"
      },
      {
        "key": "b",
        "text": "twisted"
      },
      {
        "key": "c",
        "text": "straight"
      },
      {
        "key": "d",
        "text": "rollover"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_172.png"
    ],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay."
  },
  {
    "id": "BANK-62",
    "rawId": 62,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "Cho biết mô hình mạng Wifi khi hai máy laptop kết nối mạng trực tiếp với nhau bằng card mạng wifi ?",
    "options": [
      {
        "key": "a",
        "text": "Base Station Subsystem (BSS)"
      },
      {
        "key": "b",
        "text": "Ad hoc"
      },
      {
        "key": "c",
        "text": "Extended Service Set (ESS)"
      },
      {
        "key": "d",
        "text": "Distribution Subsystem (DS)"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm. Mẹo liên quan: Không có AP (2 máy nối Wi-Fi trực tiếp nhau) = **Ad hoc** | 1 AP = **BSS** | Nhiều AP chung SSID = **ESS**."
  },
  {
    "id": "BANK-63",
    "rawId": 63,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "Xem hình vẽ sau, cho biết mô hình triển khai mạng Wifi?",
    "options": [
      {
        "key": "a",
        "text": "Distribution Subsystem (DS)"
      },
      {
        "key": "b",
        "text": "Ad hoc"
      },
      {
        "key": "c",
        "text": "Extended Service Set (ESS)"
      },
      {
        "key": "d",
        "text": "Base Station Subsystem (BSS)"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [
      "img_176.png"
    ],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm. Mẹo liên quan: Nhìn hình Wi-Fi thấy từ **2 vòng tròn BSS (2 AP)** trở lên nối chung dây và chung SSID → chọn ngay **ESS (Extended Service Set)**."
  },
  {
    "id": "BANK-64",
    "rawId": 64,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "multi",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Thiết bị mạng nào sau đây hoạt động ở layer Data Link",
    "options": [
      {
        "key": "a",
        "text": "hub"
      },
      {
        "key": "b",
        "text": "bridge"
      },
      {
        "key": "c",
        "text": "router"
      },
      {
        "key": "d",
        "text": "repeater"
      },
      {
        "key": "e",
        "text": "switch"
      }
    ],
    "correctKeys": [
      "b",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: Nhớ bộ đôi thiết bị mạng tầng 2 Data Link kinh điển khi làm câu chọn nhiều: **Bridge** + **Switch** (Switch = Bridge nhiều cổng)."
  },
  {
    "id": "BANK-65",
    "rawId": 65,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Card mạng hoạt động ở tầng nào trong mô hình OSI",
    "options": [
      {
        "key": "a",
        "text": "transport"
      },
      {
        "key": "b",
        "text": "physical"
      },
      {
        "key": "c",
        "text": "data link"
      },
      {
        "key": "d",
        "text": "network"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP."
  },
  {
    "id": "BANK-66",
    "rawId": 66,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Chuẩn cáp mạng nào sau đây hỗ trợ tốc độ lên tới 1Gb/s sử dụng 4 cặp cáp của CAT5e?",
    "options": [
      {
        "key": "a",
        "text": "1000BASE-T"
      },
      {
        "key": "b",
        "text": "1000BASE-LX"
      },
      {
        "key": "c",
        "text": "1000BASE-X"
      },
      {
        "key": "d",
        "text": "1000BASE-SX"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Nhìn đuôi chuẩn Ethernet: đuôi **`-T`** = Twisted pair (cáp đồng CAT5e/6) | đuôi **`-SX / -LX / -FX`** = cáp quang (Fiber)."
  },
  {
    "id": "BANK-67",
    "rawId": 67,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Trường nào trong IP Header được dùng để tránh trường hợp một gói tin tồn tại mãi trên mạng?",
    "options": [
      {
        "key": "a",
        "text": "flags"
      },
      {
        "key": "b",
        "text": "checksum"
      },
      {
        "key": "c",
        "text": "header length"
      },
      {
        "key": "d",
        "text": "TTL"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Thấy 'tránh gói tin tồn tại mãi mãi / vòng lặp vô tận' → chọn ngay **TTL (Time-To-Live)** (thời gian sống của gói tin)."
  },
  {
    "id": "BANK-68",
    "rawId": 68,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "Lý do nào sau đây mà giao thức Ethernet sử dụng địa chỉ vật lý (physical address) ?",
    "options": [
      {
        "key": "a",
        "text": "Nó cho phép một máy tính xác định là ở xa hay trong mạng cục bộ"
      },
      {
        "key": "b",
        "text": "Nó tạo ra sự khác biệt giữa các cách truyền thông ở layer 2 và layer 3"
      },
      {
        "key": "c",
        "text": "Nó dùng để định danh duy nhất cho các thiết bị ở layer 2"
      },
      {
        "key": "d",
        "text": "Nó định nghĩa mô hình địa chỉ luận lý cho các thiết bị"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm. Mẹo liên quan: Phân biệt 2 địa chỉ cốt lõi: MAC (Layer 2) = **Vật lý, định danh duy nhất thiết bị** | IP (Layer 3) = **Luận lý (logic), phân biệt mạng xa/gần để định tuyến**."
  },
  {
    "id": "BANK-69",
    "rawId": 69,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "Các câu nào sau đây mô tả đúng các địa chỉ cho frame và packet mà host TestkingB nhận được từ host TestKingA?",
    "options": [
      {
        "key": "a",
        "text": "Destination MAC: 0011.43da.2c98.  Source MAC: 0007.0e97.af4e"
      },
      {
        "key": "b",
        "text": "Destination MAC: 0011.43da.2c98.  Source MAC: 0007.0e56.ab2e"
      },
      {
        "key": "c",
        "text": "Destination MAC: 0011.43da.2c98.     Source MAC: 00b0.d0ef.5f6a"
      },
      {
        "key": "d",
        "text": "Destination MAC: 0011.43da.2c98.      Source MAC: 0007.0e8f.088a"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [
      "img_186.png"
    ],
    "warningNote": "Key Moodle: `Dest MAC: 0011.43da.2c98, Source MAC: 0007.0e56.ab2e` *(Đúng kỹ thuật Source MAC phải là cổng ra Fa0/1 của router: `0007.0e8f.088a` — đáp án d)*.",
    "hint": "Gợi ý hướng tư duy: Khi Frame vừa rời Router tới Host đích: **Src MAC = MAC cổng RA của Router nối cùng LAN với Host đích**, **Dest MAC = MAC Host đích**. (Nhớ note lỗi key Moodle ở câu TestKing3 này!)."
  },
  {
    "id": "BANK-70",
    "rawId": 70,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Thiết bị làm việc ở tầng mạng và có thể định tuyến đường đi cho việc truyền thông trên mạng",
    "options": [
      {
        "key": "a",
        "text": "router"
      },
      {
        "key": "b",
        "text": "hub"
      },
      {
        "key": "c",
        "text": "switch"
      },
      {
        "key": "d",
        "text": "gateway"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: Thấy cụm từ 'tầng mạng (Network)' + 'định tuyến đường đi' → chọn ngay **router**."
  },
  {
    "id": "BANK-71",
    "rawId": 71,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "Host A đang giao tiếp với Host B. Các thông tin gì của gói tin khi dữ liệu rời khỏi Router TestKing1? Src(MAC,IP), Des(MAC,IP)",
    "options": [
      {
        "key": "a",
        "text": "Src: 000A.8A47.E612; IP: 192.168.23.4. Des: 000B.DC04.12F4; 192.168.127.7"
      },
      {
        "key": "b",
        "text": "Src: 000A.8A47.E612; 192.168.23.4. Des: 0010.7BE7.FAEF; 192.168.23.1"
      },
      {
        "key": "c",
        "text": "Src: 0010.7B3A.8191; 192.168.23.4. Des: 000B.DC04.12F4; 192.168.127.7"
      },
      {
        "key": "d",
        "text": "Src: 0010.7BE7.FAEF; 192.168.23.1. Des: 000B.DC04.12F4 ; 192.168.127.7"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [
      "img_190.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Bí kíp ăn trọn điểm mọi câu sơ đồ qua Router: **IP bất biến (Host A → Host B)** | **MAC biến đổi từng chặng (Cổng RA Router → Host B)**."
  },
  {
    "id": "BANK-72",
    "rawId": 72,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Thiết bị làm việc ở tầng Vật lý và chức năng như  một bộ khuyếch đại tín hiệu giữa 2 cổng của hai phân đoạn mạng",
    "options": [
      {
        "key": "a",
        "text": "repeater"
      },
      {
        "key": "b",
        "text": "router"
      },
      {
        "key": "c",
        "text": "hub"
      },
      {
        "key": "d",
        "text": "switch"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain."
  },
  {
    "id": "BANK-73",
    "rawId": 73,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "Các chuẩn nào sau đây không phải là chuẩn của WiFi?",
    "options": [
      {
        "key": "a",
        "text": "802.11ax"
      },
      {
        "key": "b",
        "text": "802.11g"
      },
      {
        "key": "c",
        "text": "802.11v"
      },
      {
        "key": "d",
        "text": "802.11a"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm. Mẹo liên quan: Nhớ dãy 6 chữ cái chuẩn thế hệ Wi-Fi: **a – b – g – n – ac – ax** (và mới nhất là **be** – Wi-Fi 7). Thấy chữ lạ như `802.11v` chen vào là chọn ngay!"
  },
  {
    "id": "BANK-74",
    "rawId": 74,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Những câu nào sau đây là mô tả đúng cho kiểu kết nối tin cậy trong quá trình truyền dữ liệu?",
    "options": [
      {
        "key": "a",
        "text": "Nếu hết thời gian chờ trong việc truyền gói tin thì máy gửi sẽ ngắt kết nối với máy nhận"
      },
      {
        "key": "b",
        "text": "Khi buffer đầy, dữ liệu sẽ bị loại bỏ và không được truyền lại"
      },
      {
        "key": "c",
        "text": "Là quá trình gửi dữ liệu có báo nhận"
      },
      {
        "key": "d",
        "text": "Giá trị windows-size được sử dụng để điều khiển số lượng dữ liệu truyền đi trước khi chờ báo nhận gửi về"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Nhớ từ khóa vàng: Kết nối tin cậy (Reliable) = **Gửi dữ liệu có báo nhận (ACK)** + truyền lại nếu mất."
  },
  {
    "id": "BANK-75",
    "rawId": 75,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "Phương pháp truy nhập nào có thể lắng nghe lưu thông mạng trên đường truyền trước khi truyền dữ liệu  và có phát hiện đụng độ",
    "options": [
      {
        "key": "a",
        "text": "Token Ring"
      },
      {
        "key": "b",
        "text": "Token Bus"
      },
      {
        "key": "c",
        "text": "CSMA/CD"
      },
      {
        "key": "d",
        "text": "CSMA/CA"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm. Mẹo liên quan: Phân biệt 2 chữ cuối: **CD** (Detection = Phát hiện đụng độ → Ethernet có dây) vs **CA** (Avoidance = Tránh đụng độ → Wi-Fi không dây)."
  },
  {
    "id": "BANK-76",
    "rawId": 76,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Giao thức nào thực hiện truyền các thông báo điều khiển giữa các gateway hay trạm của liên mạng",
    "options": [
      {
        "key": "a",
        "text": "ICMP"
      },
      {
        "key": "b",
        "text": "ARP"
      },
      {
        "key": "c",
        "text": "RARP"
      },
      {
        "key": "d",
        "text": "TCP"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Thấy cụm 'thông báo điều khiển' (Control Message) giữa các gateway/trạm → đọc chữ **C** trong I**C**MP là chốt liền!"
  },
  {
    "id": "BANK-77",
    "rawId": 77,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Dịch vụ HTTP ở tầng Application sử dụng cơ chế truyền nào ở tầng Transport",
    "options": [
      {
        "key": "a",
        "text": "half-duplex"
      },
      {
        "key": "b",
        "text": "best-effort"
      },
      {
        "key": "c",
        "text": "reliable"
      },
      {
        "key": "d",
        "text": "full-duplex"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)!"
  },
  {
    "id": "BANK-78",
    "rawId": 78,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Chuẩn Ethernet nào có sử dụng cáp quang:",
    "options": [
      {
        "key": "a",
        "text": "1000BASE-RX"
      },
      {
        "key": "b",
        "text": "1000BASE-FX"
      },
      {
        "key": "c",
        "text": "1000BASE-CX"
      },
      {
        "key": "d",
        "text": "1000BASE-TX"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Nhớ nhanh chữ cái sau dấu gạch ngang: **F** = Fiber (quang) | **T** = Twisted pair (cáp đồng xoắn đôi) | **C** = Copper (đồng ngắn)."
  },
  {
    "id": "BANK-79",
    "rawId": 79,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "Công nghệ LAN nào sử dụng CSMA/CD",
    "options": [
      {
        "key": "a",
        "text": "Ethernet"
      },
      {
        "key": "b",
        "text": "Token Bus"
      },
      {
        "key": "c",
        "text": "FDDI"
      },
      {
        "key": "d",
        "text": "Token Ring"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm."
  },
  {
    "id": "BANK-80",
    "rawId": 80,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "Công nghệ nào sử dụng vòng tròn phụ hoạt động khi hệ thống bị lỗi và có tác dụng sửa lỗi",
    "options": [
      {
        "key": "a",
        "text": "Token Bus"
      },
      {
        "key": "b",
        "text": "FDDI"
      },
      {
        "key": "c",
        "text": "Ethernet"
      },
      {
        "key": "d",
        "text": "Token Ring"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm. Mẹo liên quan: Thấy 'vòng tròn phụ', 'vòng kép', 'cáp quang 100Mbps tự sửa lỗi khi đứt' → chọn ngay **FDDI**."
  },
  {
    "id": "BANK-81",
    "rawId": 81,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.5. FTP & Email",
    "prompt": "Dịch vụ nào cho phép chuyển các file từ trạm này sang trạm khác, bất kể yếu tố địa lý hay hệ điều hành sử dụng",
    "options": [
      {
        "key": "a",
        "text": "Telnet"
      },
      {
        "key": "b",
        "text": "SMTP"
      },
      {
        "key": "c",
        "text": "FTP"
      },
      {
        "key": "d",
        "text": "HTTP"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Thấy từ khóa \"chuyển các file từ trạm này sang trạm khác, bất kể địa lý hay HĐH\" → chọn ngay FTP (File Transfer Protocol)."
  },
  {
    "id": "BANK-82",
    "rawId": 82,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Đơn vị dữ liệu datagram được dùng trong giao thức nào trong TCP/IP",
    "options": [
      {
        "key": "a",
        "text": "TCP"
      },
      {
        "key": "b",
        "text": "ICMP"
      },
      {
        "key": "c",
        "text": "IP"
      },
      {
        "key": "d",
        "text": "UDP"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Nhớ nhanh: TCP → Segment, IP → Datagram (IP datagram) / Packet, Ethernet → Frame. Gặp câu tiếng Việt hỏi \"datagram\" trong TCP/IP mà có cả IP và UDP thì chọn **IP**."
  },
  {
    "id": "BANK-83",
    "rawId": 83,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.5. FTP & Email",
    "prompt": "Giao thức cho phép gửi thư đi",
    "options": [
      {
        "key": "a",
        "text": "SNMP"
      },
      {
        "key": "b",
        "text": "FTP"
      },
      {
        "key": "c",
        "text": "SMTP"
      },
      {
        "key": "d",
        "text": "ICMP"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Nhớ mẹo chữ cái đầu: SMTP = Send Mail To People (gửi đi, TCP/25); đừng nhầm với SNMP (Network Management)."
  },
  {
    "id": "BANK-84",
    "rawId": 84,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Thiết bị làm việc ở tầng Vật lý và chức năng như  một bộ khuyếch đại tín hiệu giữa 2 cổng của hai phân đoạn mạng",
    "options": [
      {
        "key": "a",
        "text": "router"
      },
      {
        "key": "b",
        "text": "switch"
      },
      {
        "key": "c",
        "text": "repeater"
      },
      {
        "key": "d",
        "text": "hub"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain."
  },
  {
    "id": "BANK-85",
    "rawId": 85,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Hai nhà cung cấp dịch vụ ISP kết nối với nhau qua thiết bị",
    "options": [
      {
        "key": "a",
        "text": "repeater"
      },
      {
        "key": "b",
        "text": "router"
      },
      {
        "key": "c",
        "text": "switch"
      },
      {
        "key": "d",
        "text": "hub"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: Kết nối khác mạng / kết nối LAN ra Internet / kết nối giữa các ISP → luôn là **Router** (tầng 3)."
  },
  {
    "id": "BANK-86",
    "rawId": 86,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Hai nhà cung cấp dịch vụ ISP kết nối với nhau qua thiết bị",
    "options": [
      {
        "key": "a",
        "text": "router"
      },
      {
        "key": "b",
        "text": "switch"
      },
      {
        "key": "c",
        "text": "repeater"
      },
      {
        "key": "d",
        "text": "hub"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: Kết nối khác mạng / kết nối LAN ra Internet / kết nối giữa các ISP → luôn là **Router** (tầng 3)."
  },
  {
    "id": "BANK-87",
    "rawId": 87,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "Trong frame, trường nào được dùng để phát hiện lỗi",
    "options": [
      {
        "key": "a",
        "text": "Flag"
      },
      {
        "key": "b",
        "text": "MTU"
      },
      {
        "key": "c",
        "text": "PDU"
      },
      {
        "key": "d",
        "text": "FCS"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm. Mẹo liên quan: FCS = **F**rame **C**heck **S**equence (Chuỗi kiểm tra khung) → thấy \"Check\" là nhớ ngay dùng CRC để **phát hiện lỗi** ở cuối frame."
  },
  {
    "id": "BANK-88",
    "rawId": 88,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Giao thức  nào trong TCP/IP có trao đổi thông tin điều khiển trước khi truyền dữ liệu",
    "options": [
      {
        "key": "a",
        "text": "IP"
      },
      {
        "key": "b",
        "text": "UDP"
      },
      {
        "key": "c",
        "text": "ICMP"
      },
      {
        "key": "d",
        "text": "TCP"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Trao đổi điều khiển trước khi truyền = Hướng kết nối (Connection-oriented) = Bắt tay 3 bước (SYN → SYN-ACK → ACK) = **TCP**."
  },
  {
    "id": "BANK-89",
    "rawId": 89,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "Cable gì?",
    "options": [
      {
        "key": "a",
        "text": "fiber"
      },
      {
        "key": "b",
        "text": "coxial"
      },
      {
        "key": "c",
        "text": "twisted pair"
      },
      {
        "key": "d",
        "text": "thinnet"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [
      "img_155.png"
    ],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Thấy hình cáp có 1 lõi đồng to ở giữa + lớp nhựa trắng + lớp lưới kim loại bọc ngoài → chọn ngay **coaxial** (đề hay gõ nhầm là `coxial`)."
  },
  {
    "id": "BANK-90",
    "rawId": 90,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.2. Phân lớp IPv4, IP Private/Public & NAT",
    "prompt": "Phần nào trong địa chỉ IP được ROUTER sử dụng khi tìm đường đi",
    "options": [
      {
        "key": "a",
        "text": "Network address"
      },
      {
        "key": "b",
        "text": "PC address"
      },
      {
        "key": "c",
        "text": "Host address"
      },
      {
        "key": "d",
        "text": "router address"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Dùng công thức Bước nhảy = 2ʰ (hoặc 256 − Mask), Network = IP AND Mask (Casio BASE-N), Broadcast = Net + Bước nhảy − 1, Host dùng được = 2ʰ − 2. Mẹo liên quan: Nhớ quy tắc vàng: Switch nhìn MAC, Router nhìn Network ID (phần mạng của IP) để tìm đường."
  },
  {
    "id": "BANK-91",
    "rawId": 91,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.2. Phân lớp IPv4, IP Private/Public & NAT",
    "prompt": "Địa chỉ 19.219.255.255 là địa chỉ gì",
    "options": [
      {
        "key": "a",
        "text": "Broadcast lớp A"
      },
      {
        "key": "b",
        "text": "Broadcast lớp B"
      },
      {
        "key": "c",
        "text": "Host lớp B"
      },
      {
        "key": "d",
        "text": "Broadcast lớp C"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": "Key Moodle: `Broadcast lớp B` *(Đề gõ thiếu 1 chữ số, gốc là `191.219.255.255`; nếu đúng là `19.219.255.255` thì là Host lớp A)*.",
    "hint": "Dùng công thức Bước nhảy = 2ʰ (hoặc 256 − Mask), Network = IP AND Mask (Casio BASE-N), Broadcast = Net + Bước nhảy − 1, Host dùng được = 2ʰ − 2."
  },
  {
    "id": "BANK-92",
    "rawId": 92,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Một mạng con lớp B mượn 5 bit để chia subnet thì subnetmask sẽ là",
    "options": [
      {
        "key": "a",
        "text": "255.255.255.1"
      },
      {
        "key": "b",
        "text": "255.255.255.128"
      },
      {
        "key": "c",
        "text": "255.255.248.0"
      },
      {
        "key": "d",
        "text": "255.255.255.248"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-93",
    "rawId": 93,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Một mạng lớp B cần chia thành 3 mạng con sử dụng subnet mask nào sau đây",
    "options": [
      {
        "key": "a",
        "text": "255.255.192.0"
      },
      {
        "key": "b",
        "text": "255.255.255.224"
      },
      {
        "key": "c",
        "text": "255.255.255.192"
      },
      {
        "key": "d",
        "text": "255.255.224.0"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-94",
    "rawId": 94,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.4. Địa chỉ IPv6",
    "prompt": "Địa chỉ IPv6 nào dưới đây tương đương với địa chỉ loopback của IPv4 127.0.0.1",
    "options": [
      {
        "key": "a",
        "text": "::1"
      },
      {
        "key": "b",
        "text": "2000::/3"
      },
      {
        "key": "c",
        "text": "::"
      },
      {
        "key": "d",
        "text": "0::/10"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Ghi nhớ bộ 3 IPv6 cơ bản: Unspecified = :: (0.0.0.0), Loopback = ::1 (127.0.0.1), Link-Local = FE80::/10."
  },
  {
    "id": "BANK-95",
    "rawId": 95,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.4. Địa chỉ IPv6",
    "prompt": "Địa chỉ nào biểu diễn địa chỉ link-local của IPv6",
    "options": [
      {
        "key": "a",
        "text": "FE81::280f.512b:e14f:3d69"
      },
      {
        "key": "b",
        "text": "FE80::380e:611a:e14f:3d69"
      },
      {
        "key": "c",
        "text": "FE08::280e:611:a:f14f.3d69"
      },
      {
        "key": "d",
        "text": "FEFE:0345:5f1b::e14d:3d69"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Link-Local IPv6 → tìm ngay tiền tố FE80:: và soi kỹ xem có bị gài bẫy dấu chấm (.) thay cho dấu hai chấm (:) không!"
  },
  {
    "id": "BANK-96",
    "rawId": 96,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Một mạng con lớp B mượn 5 bit để chia subnet thì subnet mask sẽ là:",
    "options": [
      {
        "key": "a",
        "text": "255.255.255.248"
      },
      {
        "key": "b",
        "text": "255.255.248.0"
      },
      {
        "key": "c",
        "text": "255.255.255.128"
      },
      {
        "key": "d",
        "text": "255.255.255.1"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-97",
    "rawId": 97,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Mạng có subnet mask 255.255.255.192 có thể đánh địa chỉ cho bao nhiêu máy",
    "options": [
      {
        "key": "a",
        "text": "192"
      },
      {
        "key": "b",
        "text": "124"
      },
      {
        "key": "c",
        "text": "62"
      },
      {
        "key": "d",
        "text": "64"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Mẹo 3 giây: Số máy = (256 - mask) - 2. Ở đây: (256 - 192) - 2 = 64 - 2 = 62!"
  },
  {
    "id": "BANK-98",
    "rawId": 98,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.2. Phân lớp IPv4, IP Private/Public & NAT",
    "prompt": "Địa chỉ IP nào sau đây là địa chỉ dạng Private",
    "options": [
      {
        "key": "a",
        "text": "172.30.150.1"
      },
      {
        "key": "b",
        "text": "172.50.30.1"
      },
      {
        "key": "c",
        "text": "11.11.11.11"
      },
      {
        "key": "d",
        "text": "193.120.56.1"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Dùng công thức Bước nhảy = 2ʰ (hoặc 256 − Mask), Network = IP AND Mask (Casio BASE-N), Broadcast = Net + Bước nhảy − 1, Host dùng được = 2ʰ − 2. Mẹo liên quan: Nhớ nhanh 3 mốc IP Private: 10.x.x.x | 172.[16..31].x.x | 192.168.x.x. Mọi số nằm ngoài 3 khung này là Public."
  },
  {
    "id": "BANK-99",
    "rawId": 99,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Địa chỉ mạng lớp B 172.16.0.0/19 cung cấp bao nhiêu mạng con và số host trong 1 mạng con?",
    "options": [
      {
        "key": "a",
        "text": "7 subnets, mỗi subnet có 30 hosts"
      },
      {
        "key": "b",
        "text": "8 subnets, mỗi subnet có 30 hosts"
      },
      {
        "key": "c",
        "text": "7 subnets, mỗi subnet có 8190 hosts"
      },
      {
        "key": "d",
        "text": "7 subnets, mỗi subnet có 2046 hosts"
      },
      {
        "key": "e",
        "text": "8 subnets, mỗi subnet có 8190 hosts"
      }
    ],
    "correctKeys": [
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Số subnet luôn là lũy thừa của 2 (2, 4, 8, 16...) — không bao giờ là số lẻ như 7! Loại ngay a, c, d, chỉ cần tính 2¹³ - 2 = 8190 → chọn e."
  },
  {
    "id": "BANK-100",
    "rawId": 100,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Địa chỉ mạng của Host có địa chỉ IP là 172.16.66.0/21 là bao nhiêu?",
    "options": [
      {
        "key": "a",
        "text": "172.16.48.0"
      },
      {
        "key": "b",
        "text": "172.16.36.0"
      },
      {
        "key": "c",
        "text": "172.16.64.0"
      },
      {
        "key": "d",
        "text": "172.16.0.0"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-101",
    "rawId": 101,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Giả sử cần 500 subnets, mỗi subnet có khoảng 100 hosts. Subnetmask nào sẽ được dùng, biết hệ thống dùng địa chỉ IP  Lớp B?",
    "options": [
      {
        "key": "a",
        "text": "255.255.254.0"
      },
      {
        "key": "b",
        "text": "255.255.255.0"
      },
      {
        "key": "c",
        "text": "255.255.255.128"
      },
      {
        "key": "d",
        "text": "255.255.255.252"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-102",
    "rawId": 102,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Nếu một cổng Ethernet trên Router được gán địa chỉ IP là 172.16.112.1/25, thì địa chỉ mạng con hợp lệ là gì?",
    "options": [
      {
        "key": "a",
        "text": "172.16.112.0"
      },
      {
        "key": "b",
        "text": "172.16.255.0"
      },
      {
        "key": "c",
        "text": "172.16.0.0"
      },
      {
        "key": "d",
        "text": "172.16.96.0"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Thấy /25 trở lên (/25–/30) → 3 octet đầu GIỮ NGUYÊN 100%! Ở đây chỉ có đáp án a giữ nguyên 172.16.112 → chọn trong 2 giây."
  },
  {
    "id": "BANK-103",
    "rawId": 103,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "HOST A trên mạng con Teachers truyền một gói tin đến HOST D trên mạng con Student. Địa chỉ Lớp 2 và Lớp 3 nào được chứa trong các PDU\nđược truyền từ Router đến HOST D?",
    "options": [
      {
        "key": "a",
        "text": "Destination MAC: 00-00-0c-94-36-cd Source MAC: 00-00-0c-94-36-aa Destination IP: 172.16.20.200 Source IP: 172.16.20.99"
      },
      {
        "key": "b",
        "text": "Destination MAC: 00-00-0c-94-36-cc Source MAC: 00-00-0c-94-36-aa Destination IP: 172.16.20.100 Source IP: 172.16.10.100"
      },
      {
        "key": "c",
        "text": "Destination MAC: 00-00-0c-94-36-dd Source MAC: 00-00-0c-94-36-ab Destination IP: 172.16.20.200 Source IP: 172.16.10.100"
      },
      {
        "key": "d",
        "text": "Destination MAC: 00-00-0c-94-36-dd Source MAC: 00-00-0c-94-36-cd Destination IP: 172.16.20.200 Source IP: 172.16.10.100"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_225.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Nhớ quy tắc bất di bất dịch: **IP giữ nguyên từ đầu tới cuối (A → D), MAC đổi theo từng chặng (cổng RA của Router → đích kế tiếp)**. Chặng Router → Host D thì Src MAC là cổng RA `..-cd`, Dest MAC là `..-dd`."
  },
  {
    "id": "BANK-104",
    "rawId": 104,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "Nếu Host B muốn gửi gói tin đến Host A, địa chỉ đích nào sẽ ở trong khung dữ liệu (frame) khi nó rời Host B?",
    "options": [
      {
        "key": "a",
        "text": "172.168.11.88"
      },
      {
        "key": "b",
        "text": "172.168.10.130"
      },
      {
        "key": "c",
        "text": "BB:BB:BB:BB:BB:BB"
      },
      {
        "key": "d",
        "text": "CC:CC:CC:CC:CC:CC"
      },
      {
        "key": "e",
        "text": "AA:AA:AA:AA:AA:AA"
      },
      {
        "key": "f",
        "text": "172.168.11.65"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_229.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Thấy chữ **Frame** → chọn **MAC** (loại hết IP). Gửi khác mạng → MAC đích khi rời Host luôn là **MAC của Default Gateway gần Host gửi nhất** (với Host B là R1 → `CC:..`)."
  },
  {
    "id": "BANK-105",
    "rawId": 105,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Giá trị AD (Administrative Distance) mặc định của OSPF là?",
    "options": [
      {
        "key": "a",
        "text": "110"
      },
      {
        "key": "b",
        "text": "150"
      },
      {
        "key": "c",
        "text": "120"
      },
      {
        "key": "d",
        "text": "90"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Thuộc chuỗi AD vàng: Connected (0) < Static (1) < EIGRP (90) < IGRP (100) < OSPF (110) < RIP (120). Nhớ nhanh: OSPF đứng giữa 100 và 120 nên là 110."
  },
  {
    "id": "BANK-106",
    "rawId": 106,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Giá trị AD (Administrative Distance) mặc định của OSPF là?",
    "options": [
      {
        "key": "a",
        "text": "120"
      },
      {
        "key": "b",
        "text": "150"
      },
      {
        "key": "c",
        "text": "110"
      },
      {
        "key": "d",
        "text": "90"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Thuộc chuỗi AD vàng: Connected (0) < Static (1) < EIGRP (90) < IGRP (100) < OSPF (110) < RIP (120). Nhớ nhanh: OSPF đứng giữa 100 và 120 nên là 110."
  },
  {
    "id": "BANK-107",
    "rawId": 107,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Giá trị AD (Administrative Distance) mặc định của RIP là?",
    "options": [
      {
        "key": "a",
        "text": "120"
      },
      {
        "key": "b",
        "text": "90"
      },
      {
        "key": "c",
        "text": "150"
      },
      {
        "key": "d",
        "text": "110"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Nhớ thang tăng 10 đơn vị của các giao thức động phổ biến: EIGRP = 90 → IGRP = 100 → OSPF = 110 → RIP = 120 (RIP yếu nhất nên AD to nhất là 120)."
  },
  {
    "id": "BANK-108",
    "rawId": 108,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Giá trị AD (Administrative Distance) mặc định của RIP là?",
    "options": [
      {
        "key": "a",
        "text": "110"
      },
      {
        "key": "b",
        "text": "150"
      },
      {
        "key": "c",
        "text": "90"
      },
      {
        "key": "d",
        "text": "120"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Nhớ thang tăng 10 đơn vị của các giao thức động phổ biến: EIGRP = 90 → IGRP = 100 → OSPF = 110 → RIP = 120 (RIP yếu nhất nên AD to nhất là 120)."
  },
  {
    "id": "BANK-109",
    "rawId": 109,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Giá trị AD (Administrative Distance) mặc định của Static Routing là?",
    "options": [
      {
        "key": "a",
        "text": "1"
      },
      {
        "key": "b",
        "text": "150"
      },
      {
        "key": "c",
        "text": "120"
      },
      {
        "key": "d",
        "text": "90"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Connected = 0 (gắn ngay trên mình), Static = 1 (admin tự tay cấu hình nên tin cậy số 1 chỉ sau chính mình)."
  },
  {
    "id": "BANK-110",
    "rawId": 110,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Giá trị AD (Administrative Distance) mặc định của Static Routing là?",
    "options": [
      {
        "key": "a",
        "text": "150"
      },
      {
        "key": "b",
        "text": "90"
      },
      {
        "key": "c",
        "text": "120"
      },
      {
        "key": "d",
        "text": "1"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Connected = 0 (gắn ngay trên mình), Static = 1 (admin tự tay cấu hình nên tin cậy số 1 chỉ sau chính mình)."
  },
  {
    "id": "BANK-111",
    "rawId": 111,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Một VLAN là một tập các thiết bị nằm cùng miền ________.",
    "options": [
      {
        "key": "a",
        "text": "Bandwidth domain"
      },
      {
        "key": "b",
        "text": "Storm domain"
      },
      {
        "key": "c",
        "text": "Broadcast domain"
      },
      {
        "key": "d",
        "text": "Collision domain"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-112",
    "rawId": 112,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Which domain do devices in a VLAN belong to?",
    "options": [
      {
        "key": "a",
        "text": "Storm domain"
      },
      {
        "key": "b",
        "text": "Collision domain"
      },
      {
        "key": "c",
        "text": "Broadcast domain"
      },
      {
        "key": "d",
        "text": "Bandwidth domain"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-113",
    "rawId": 113,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Một VLAN là một tập các thiết bị nằm cùng miền ________.",
    "options": [
      {
        "key": "a",
        "text": "Collision domain"
      },
      {
        "key": "b",
        "text": "Storm domain"
      },
      {
        "key": "c",
        "text": "Broadcast domain"
      },
      {
        "key": "d",
        "text": "Bandwidth domain"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-114",
    "rawId": 114,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Thiết bị nào sau đây được dùng để kết nối các VLAN",
    "options": [
      {
        "key": "a",
        "text": "Bridge"
      },
      {
        "key": "b",
        "text": "Router"
      },
      {
        "key": "c",
        "text": "Hub"
      },
      {
        "key": "d",
        "text": "Switch"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Khác VLAN = Khác mạng (Subnet) → Muốn nói chuyện giữa hai mạng khác nhau bắt buộc phải qua thiết bị Layer 3 là Router."
  },
  {
    "id": "BANK-115",
    "rawId": 115,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Thiết bị nào sau đây được dùng để kết nối các VLAN",
    "options": [
      {
        "key": "a",
        "text": "Switch"
      },
      {
        "key": "b",
        "text": "Bridge"
      },
      {
        "key": "c",
        "text": "Hub"
      },
      {
        "key": "d",
        "text": "Router"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Khác VLAN = Khác mạng (Subnet) → Muốn nói chuyện giữa hai mạng khác nhau bắt buộc phải qua thiết bị Layer 3 là Router."
  },
  {
    "id": "BANK-116",
    "rawId": 116,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Giao thức STP dùng để làm gì?",
    "options": [
      {
        "key": "a",
        "text": "Dùng để cập nhật định tuyến trong môi trường Switch"
      },
      {
        "key": "b",
        "text": "Dùng để quản lý việc thêm, xóa, sửa thông tin VLAN trong hệ thống có nhiều Switch"
      },
      {
        "key": "c",
        "text": "Dùng để chống \"routing loop\"  trong mạng"
      },
      {
        "key": "d",
        "text": "Dùng để tránh \"switching loop\" trong mạng"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW. Mẹo liên quan: STP = Switch Loop (Layer 2); Split Horizon / TTL = Routing Loop (Layer 3); VTP = Đồng bộ VLAN. Đọc kỹ chữ 'switching loop' để không chọn nhầm 'routing loop'!"
  },
  {
    "id": "BANK-117",
    "rawId": 117,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Giao thức STP dùng để làm gì?",
    "options": [
      {
        "key": "a",
        "text": "Dùng để quản lý việc thêm, xóa, sửa thông tin VLAN trong hệ thống có nhiều Switch"
      },
      {
        "key": "b",
        "text": "Dùng để tránh \"switching loop\" trong mạng"
      },
      {
        "key": "c",
        "text": "Dùng để cập nhật định tuyến trong môi trường Switch"
      },
      {
        "key": "d",
        "text": "Dùng để chống \"routing loop\"  trong mạng"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW. Mẹo liên quan: STP = Switch Loop (Layer 2); Split Horizon / TTL = Routing Loop (Layer 3); VTP = Đồng bộ VLAN. Đọc kỹ chữ 'switching loop' để không chọn nhầm 'routing loop'!"
  },
  {
    "id": "BANK-118",
    "rawId": 118,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Để kiểm tra interface fa0/5 có được gán cho VLAN 10 không, thì ta sử dụng lệnh nào sau đây?",
    "options": [
      {
        "key": "a",
        "text": "show vtp"
      },
      {
        "key": "b",
        "text": "show vlan"
      },
      {
        "key": "c",
        "text": "show ip interface"
      },
      {
        "key": "d",
        "text": "show interfaces trunk"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-119",
    "rawId": 119,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Để kiểm tra interface fa0/5 có được gán cho VLAN 10 không, thì ta sử dụng lệnh nào sau đây?",
    "options": [
      {
        "key": "a",
        "text": "show interfaces trunk"
      },
      {
        "key": "b",
        "text": "show vtp"
      },
      {
        "key": "c",
        "text": "show ip interface"
      },
      {
        "key": "d",
        "text": "show vlan"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-120",
    "rawId": 120,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Để kiểm tra interface fa0/5 đã được kích hoạt đường giao tiếp chung của các VLAN, thì ta sử dụng lệnh nào sau đây?",
    "options": [
      {
        "key": "a",
        "text": "show vlan"
      },
      {
        "key": "b",
        "text": "show interfaces trunk"
      },
      {
        "key": "c",
        "text": "show ip interface"
      },
      {
        "key": "d",
        "text": "show vtp"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-121",
    "rawId": 121,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Tham số được STP sử dụng để bầu chọn “root bridge”?",
    "options": [
      {
        "key": "a",
        "text": "Địa chỉ MAC"
      },
      {
        "key": "b",
        "text": "IP cost"
      },
      {
        "key": "c",
        "text": "Địa chỉ IP"
      },
      {
        "key": "d",
        "text": "port cost"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW."
  },
  {
    "id": "BANK-122",
    "rawId": 122,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Tham số được STP sử dụng để bầu chọn “root bridge”?",
    "options": [
      {
        "key": "a",
        "text": "Địa chỉ IP"
      },
      {
        "key": "b",
        "text": "Địa chỉ MAC"
      },
      {
        "key": "c",
        "text": "IP cost"
      },
      {
        "key": "d",
        "text": "port cost"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW."
  },
  {
    "id": "BANK-123",
    "rawId": 123,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Để kiểm tra interface fa0/5 đã được kích hoạt đường giao tiếp chung của các VLAN, thì ta sử dụng lệnh nào sau đây?",
    "options": [
      {
        "key": "a",
        "text": "show vtp"
      },
      {
        "key": "b",
        "text": "show interfaces trunk"
      },
      {
        "key": "c",
        "text": "show ip interface"
      },
      {
        "key": "d",
        "text": "show vlan"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-124",
    "rawId": 124,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Để kiểm tra bảng định tuyến trên Router 1 thì ta sử dụng lệnh nào sau đây?",
    "options": [
      {
        "key": "a",
        "text": "show vlan"
      },
      {
        "key": "b",
        "text": "show ip interface"
      },
      {
        "key": "c",
        "text": "show routing-table"
      },
      {
        "key": "d",
        "text": "show ip route"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing."
  },
  {
    "id": "BANK-125",
    "rawId": 125,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Để kiểm tra bảng định tuyến trên Router 1 thì ta sử dụng lệnh nào sau đây?",
    "options": [
      {
        "key": "a",
        "text": "show ip interface"
      },
      {
        "key": "b",
        "text": "show ip route"
      },
      {
        "key": "c",
        "text": "show vlan"
      },
      {
        "key": "d",
        "text": "show routing-table"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing."
  },
  {
    "id": "BANK-126",
    "rawId": 126,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Giao thức nào sau đây được dùng để phân phối thông tin về cấu hình VLAN đến các Switch khác trong mạng?",
    "options": [
      {
        "key": "a",
        "text": "SNMP"
      },
      {
        "key": "b",
        "text": "STP"
      },
      {
        "key": "c",
        "text": "VTP"
      },
      {
        "key": "d",
        "text": "EIGRP"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Phân biệt bộ ba chữ cái trên Switch: VLAN = chia miền broadcast; STP = chống loop; VTP = đồng bộ/phân phối thông tin VLAN."
  },
  {
    "id": "BANK-127",
    "rawId": 127,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Giao thức nào sau đây được dùng để phân phối thông tin về cấu hình VLAN đến các Switch khác trong mạng?",
    "options": [
      {
        "key": "a",
        "text": "SNMP"
      },
      {
        "key": "b",
        "text": "EIGRP"
      },
      {
        "key": "c",
        "text": "STP"
      },
      {
        "key": "d",
        "text": "VTP"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Phân biệt bộ ba chữ cái trên Switch: VLAN = chia miền broadcast; STP = chống loop; VTP = đồng bộ/phân phối thông tin VLAN."
  },
  {
    "id": "BANK-128",
    "rawId": 128,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Xem mô hình mạng. Mục đích của việc kết nối các Switch dạng như thế này",
    "options": [
      {
        "key": "a",
        "text": "Tránh được vòng lặp"
      },
      {
        "key": "b",
        "text": "Dùng để phân hoạch mạng thành nhiều miền đụng độ"
      },
      {
        "key": "c",
        "text": "Để tăng cường tính dự phòng cho hệ thống mạng"
      },
      {
        "key": "d",
        "text": "Dùng để phân hoạch mạng thành nhiều miền đụng độ"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [
      "img_254.png"
    ],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW."
  },
  {
    "id": "BANK-129",
    "rawId": 129,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Xem mô hình mạng. Mục đích của việc kết nối các Switch dạng như thế này",
    "options": [
      {
        "key": "a",
        "text": "Tránh được vòng lặp"
      },
      {
        "key": "b",
        "text": "Dùng để phân hoạch mạng thành nhiều miền đụng độ"
      },
      {
        "key": "c",
        "text": "Dùng để phân hoạch mạng thành nhiều miền đụng độ"
      },
      {
        "key": "d",
        "text": "Để tăng cường tính dự phòng cho hệ thống mạng"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_254.png"
    ],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW."
  },
  {
    "id": "BANK-130",
    "rawId": 130,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Xem mô hình mạng. Switch nào được chọn là Root Bridge?",
    "options": [
      {
        "key": "a",
        "text": "SW2"
      },
      {
        "key": "b",
        "text": "SW3"
      },
      {
        "key": "c",
        "text": "SW1"
      },
      {
        "key": "d",
        "text": "Không có Switch nào"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [
      "img_260.png"
    ],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW. Mẹo liên quan: STP bầu Root Bridge luôn ưu tiên NHỎ NHẤT: Priority nhỏ nhất trước → bằng nhau thì MAC nhỏ nhất (`5 < 6 < 7` ⇒ chọn SW1)."
  },
  {
    "id": "BANK-131",
    "rawId": 131,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Xem mô hình mạng. Switch nào được chọn là Root Bridge?",
    "options": [
      {
        "key": "a",
        "text": "Không có Switch nào"
      },
      {
        "key": "b",
        "text": "SW1"
      },
      {
        "key": "c",
        "text": "SW2"
      },
      {
        "key": "d",
        "text": "SW3"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [
      "img_260.png"
    ],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW. Mẹo liên quan: STP bầu Root Bridge luôn ưu tiên NHỎ NHẤT: Priority nhỏ nhất trước → bằng nhau thì MAC nhỏ nhất (`5 < 6 < 7` ⇒ chọn SW1)."
  },
  {
    "id": "BANK-132",
    "rawId": 132,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Xem mô hình mạng. Những thông tin cấu hình nào sau đây là đúng cho các host trong mô hình trên?",
    "options": [
      {
        "key": "a",
        "text": "Địa chỉ IP của HB: 192.1.1.125"
      },
      {
        "key": "b",
        "text": "Subnet mask của HA: 255.255.255.224"
      },
      {
        "key": "c",
        "text": "Subnet mask của HC: 255.255.255.224"
      },
      {
        "key": "d",
        "text": "Địa chỉ IP của HC: 192.1.1.66"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [
      "img_266.png"
    ],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Đọc bài tập IP/ROAS luôn kiểm tra 3 thứ theo thứ tự: (1) Tiền tố mạng `192.168.1.` có bị bẫy thành `192.1.1.` không? (2) Đúng VLAN chưa? (3) `/26 = .192`, `/27 = .224`."
  },
  {
    "id": "BANK-133",
    "rawId": 133,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Xem mô hình mạng. Những thông tin cấu hình nào sau đây là đúng cho các host trong mô hình trên?",
    "options": [
      {
        "key": "a",
        "text": "Địa chỉ IP của HB: 192.1.1.125"
      },
      {
        "key": "b",
        "text": "Subnet mask của HC: 255.255.255.224"
      },
      {
        "key": "c",
        "text": "Subnet mask của HA: 255.255.255.224"
      },
      {
        "key": "d",
        "text": "Địa chỉ IP của HC: 192.1.1.66"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [
      "img_266.png"
    ],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Đọc bài tập IP/ROAS luôn kiểm tra 3 thứ theo thứ tự: (1) Tiền tố mạng `192.168.1.` có bị bẫy thành `192.1.1.` không? (2) Đúng VLAN chưa? (3) `/26 = .192`, `/27 = .224`."
  },
  {
    "id": "BANK-134",
    "rawId": 134,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Xem mô hình mạng. Những thông tin cấu hình nào sau đây là đúng cho các host trong mô hình trên?",
    "options": [
      {
        "key": "a",
        "text": "Địa chỉ IP của HA: 192.168.1.128"
      },
      {
        "key": "b",
        "text": "Subnet mask của HA: 255.255.255.224"
      },
      {
        "key": "c",
        "text": "Địa chỉ IP của HC: 192.1.1.66"
      },
      {
        "key": "d",
        "text": "Địa chỉ IP máy HB là 192.168.1.100"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_272.png"
    ],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Nhớ dải VLAN 10 `/26`: `64` (mạng) → `65` (GW) → `66..126` (HA, HB → `.100` chuẩn!) → `127` (broadcast). Đừng để bị lừa bởi `.128` (là Network ID của VLAN 20)."
  },
  {
    "id": "BANK-135",
    "rawId": 135,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Xem mô hình mạng. Những thông tin cấu hình nào sau đây là đúng cho các host trong mô hình trên?",
    "options": [
      {
        "key": "a",
        "text": "Subnet mask của HA: 255.255.255.224"
      },
      {
        "key": "b",
        "text": "Địa chỉ IP của HC: 192.1.1.66"
      },
      {
        "key": "c",
        "text": "Địa chỉ IP của HA: 192.168.1.128"
      },
      {
        "key": "d",
        "text": "Địa chỉ IP máy HB là 192.168.1.100"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_272.png"
    ],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Nhớ dải VLAN 10 `/26`: `64` (mạng) → `65` (GW) → `66..126` (HA, HB → `.100` chuẩn!) → `127` (broadcast). Đừng để bị lừa bởi `.128` (là Network ID của VLAN 20)."
  },
  {
    "id": "BANK-136",
    "rawId": 136,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Xem mô hình mạng. Router trong mô hình mạng được cấu hình như trên. Switch kết nối với router qua đường trunk. Trên Switch cấu hình 3\nVLAN: VLAN1, VLAN2, and VLAN3. Một máy tính A kết nối vào VLAN2. Hỏi địa chỉ default gateway phải đặt cho máy tính này là địa chỉ nào\nsau đây?",
    "options": [
      {
        "key": "a",
        "text": "192.168.1.1"
      },
      {
        "key": "b",
        "text": "192.168.3.1"
      },
      {
        "key": "c",
        "text": "192.168.2.1"
      },
      {
        "key": "d",
        "text": "192.168.3.2"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [
      "img_282.png"
    ],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-137",
    "rawId": 137,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Xem mô hình mạng. Router trong mô hình mạng được cấu hình như trên. Switch kết nối với router qua đường trunk. Trên Switch cấu hình 3\nVLAN: VLAN1, VLAN2, and VLAN3. Một máy tính A kết nối vào VLAN2. Hỏi địa chỉ default gateway phải đặt cho máy tính này là địa chỉ nào\nsau đây?",
    "options": [
      {
        "key": "a",
        "text": "192.168.3.1"
      },
      {
        "key": "b",
        "text": "192.168.1.1"
      },
      {
        "key": "c",
        "text": "192.168.2.1"
      },
      {
        "key": "d",
        "text": "192.168.3.2"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [
      "img_282.png"
    ],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-138",
    "rawId": 138,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Xem mô hình mạng. Router trong mô hình mạng được cấu hình như trên. Switch kết nối với router qua đường trunk. Trên Switch cấu hình 3\nVLAN: VLAN1, VLAN2, and VLAN3. Một máy tính A kết nối vào VLAN2. Hỏi địa chỉ IP có thể đặt cho máy tính này là địa chỉ nào sau đây?",
    "options": [
      {
        "key": "a",
        "text": "192.168.2.255"
      },
      {
        "key": "b",
        "text": "192.168.2.100"
      },
      {
        "key": "c",
        "text": "192.168.2.0"
      },
      {
        "key": "d",
        "text": "192.168.2.1"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [
      "img_291.png"
    ],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Đặt IP cho host trong mạng `/24`: luôn loại 3 địa chỉ 'cấm kỵ' là `.0` (Network), `.255` (Broadcast) và `.1` (Gateway của Router) → còn lại `.100` là đúng!"
  },
  {
    "id": "BANK-139",
    "rawId": 139,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Xem mô hình mạng. Router trong mô hình mạng được cấu hình như trên. Switch kết nối với router qua đường trunk. Trên Switch cấu hình 3\nVLAN: VLAN1, VLAN2, and VLAN3. Một máy tính A kết nối vào VLAN2. Hỏi địa chỉ IP có thể đặt cho máy tính này là địa chỉ nào sau đây?",
    "options": [
      {
        "key": "a",
        "text": "192.168.2.0"
      },
      {
        "key": "b",
        "text": "192.168.2.1"
      },
      {
        "key": "c",
        "text": "192.168.2.255"
      },
      {
        "key": "d",
        "text": "192.168.2.100"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_291.png"
    ],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Đặt IP cho host trong mạng `/24`: luôn loại 3 địa chỉ 'cấm kỵ' là `.0` (Network), `.255` (Broadcast) và `.1` (Gateway của Router) → còn lại `.100` là đúng!"
  },
  {
    "id": "BANK-140",
    "rawId": 140,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Xem mô hình mạng. Máy của Sales không liên lạc được với Server B. Những địa chỉ IP nào đánh sai",
    "options": [
      {
        "key": "a",
        "text": "192.168.1.30"
      },
      {
        "key": "b",
        "text": "192.168.1.41"
      },
      {
        "key": "c",
        "text": "192.168.1.25"
      },
      {
        "key": "d",
        "text": "192.168.1.81"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [
      "img_300.png"
    ],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-141",
    "rawId": 141,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Xem mô hình mạng. Máy của Sales không liên lạc được với Server B. Những địa chỉ IP nào đánh sai",
    "options": [
      {
        "key": "a",
        "text": "192.168.1.81"
      },
      {
        "key": "b",
        "text": "192.168.1.30"
      },
      {
        "key": "c",
        "text": "192.168.1.41"
      },
      {
        "key": "d",
        "text": "192.168.1.25"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [
      "img_300.png"
    ],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-142",
    "rawId": 142,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Xem mô hình mạng. Địa chỉ IP nào sau đây có thể được gán cho máy PC?",
    "options": [
      {
        "key": "a",
        "text": "192.168.1.145"
      },
      {
        "key": "b",
        "text": "192.168.1.160"
      },
      {
        "key": "c",
        "text": "192.168.1.159"
      },
      {
        "key": "d",
        "text": "192.168.1.143"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [
      "img_309.png"
    ],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: /28 → Block Size = 16. Lấy 158 thuộc khối [144..159] → bỏ đầu (.144) và cuối (.159), chỉ còn duy nhất .145 hợp lệ!"
  },
  {
    "id": "BANK-143",
    "rawId": 143,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Xem mô hình mạng. Địa chỉ IP nào sau đây có thể được gán cho máy PC?",
    "options": [
      {
        "key": "a",
        "text": "192.168.1.159"
      },
      {
        "key": "b",
        "text": "192.168.1.145"
      },
      {
        "key": "c",
        "text": "192.168.1.143"
      },
      {
        "key": "d",
        "text": "192.168.1.160"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [
      "img_309.png"
    ],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: /28 → Block Size = 16. Lấy 158 thuộc khối [144..159] → bỏ đầu (.144) và cuối (.159), chỉ còn duy nhất .145 hợp lệ!"
  },
  {
    "id": "BANK-144",
    "rawId": 144,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Xem mô hình mạng. Địa chỉ IP nào sau đây có thể được gán cho máy PC?",
    "options": [
      {
        "key": "a",
        "text": "192.168.1.159"
      },
      {
        "key": "b",
        "text": "192.168.1.143"
      },
      {
        "key": "c",
        "text": "192.168.1.160"
      },
      {
        "key": "d",
        "text": "192.168.1.144"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_309.png"
    ],
    "warningNote": "Key Moodle: `192.168.1.144` *(thực tế `.144` là địa chỉ mạng của `/28`, không gán cho PC được)*.",
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-145",
    "rawId": 145,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.1. Cơ chế hoạt động của Switch (L2)",
    "prompt": "Xem bảng MAC sau. Switch sẽ làm gì với các gói được gửi từ Client A đến Client E? (kiểm tra cổng)",
    "options": [
      {
        "key": "a",
        "text": "Flood"
      },
      {
        "key": "b",
        "text": "Flood and Forward"
      },
      {
        "key": "c",
        "text": "Forward"
      },
      {
        "key": "d",
        "text": "Filter"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_320.png"
    ],
    "warningNote": null,
    "hint": "Switch học MAC nguồn, lọc/chuyển tiếp theo MAC đích, unknown MAC → Flood; Store-and-forward kiểm tra lỗi đầy đủ; FragmentFree đợi 64 byte. Mẹo liên quan: Nhớ quy tắc 3F của Switch theo MAC đích: Không biết = Flood; Khác cổng = Forward; Cùng cổng = Filter."
  },
  {
    "id": "BANK-146",
    "rawId": 146,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.1. Cơ chế hoạt động của Switch (L2)",
    "prompt": "Xem bảng MAC sau. Switch sẽ làm gì với các gói được gửi từ Client A đến Client D? (kiểm tra cổng)",
    "options": [
      {
        "key": "a",
        "text": "Flood and Forward"
      },
      {
        "key": "b",
        "text": "Forward"
      },
      {
        "key": "c",
        "text": "Flood"
      },
      {
        "key": "d",
        "text": "Filter"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [
      "img_324.png"
    ],
    "warningNote": null,
    "hint": "Switch học MAC nguồn, lọc/chuyển tiếp theo MAC đích, unknown MAC → Flood; Store-and-forward kiểm tra lỗi đầy đủ; FragmentFree đợi 64 byte. Mẹo liên quan: Tra MAC đích thấy đã biết và nằm KHÁC cổng nguồn (Port 1 → Port 2) ⇒ Forward thẳng ra đúng cổng đích!"
  },
  {
    "id": "BANK-147",
    "rawId": 147,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.1. Cơ chế hoạt động của Switch (L2)",
    "prompt": "Switch thực hiện chức năng Filter dựa vào thông tin gì?",
    "options": [
      {
        "key": "a",
        "text": "IP đích"
      },
      {
        "key": "b",
        "text": "IP nguồn"
      },
      {
        "key": "c",
        "text": "MAC nguồn"
      },
      {
        "key": "d",
        "text": "MAC đích"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Switch học MAC nguồn, lọc/chuyển tiếp theo MAC đích, unknown MAC → Flood; Store-and-forward kiểm tra lỗi đầy đủ; FragmentFree đợi 64 byte."
  },
  {
    "id": "BANK-148",
    "rawId": 148,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.1. Cơ chế hoạt động của Switch (L2)",
    "prompt": "Switch thực hiện chức năng Learn dựa vào thông tin gì?",
    "options": [
      {
        "key": "a",
        "text": "IP đích"
      },
      {
        "key": "b",
        "text": "IP nguồn"
      },
      {
        "key": "c",
        "text": "MAC đích"
      },
      {
        "key": "d",
        "text": "MAC nguồn"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Switch học MAC nguồn, lọc/chuyển tiếp theo MAC đích, unknown MAC → Flood; Store-and-forward kiểm tra lỗi đầy đủ; FragmentFree đợi 64 byte."
  },
  {
    "id": "BANK-149",
    "rawId": 149,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.1. Cơ chế hoạt động của Switch (L2)",
    "prompt": "Switch làm gì khi nhận được một khung dữ liệu (frame) trên một cổng với MAC đích là không xác định?",
    "options": [
      {
        "key": "a",
        "text": "Flood frame trên mạng (phía cổng nhận) để tìm kiếm thiết bị"
      },
      {
        "key": "b",
        "text": "Bỏ các frame"
      },
      {
        "key": "c",
        "text": "Chuyển frame ngược lại nơi gửi"
      },
      {
        "key": "d",
        "text": "Forward frame trên một port khác"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Switch học MAC nguồn, lọc/chuyển tiếp theo MAC đích, unknown MAC → Flood; Store-and-forward kiểm tra lỗi đầy đủ; FragmentFree đợi 64 byte. Mẹo liên quan: MAC đích chưa biết (Unknown Unicast) → chắc chắn **Flood** (phát tràn ra tất cả các cổng còn lại trong VLAN để tìm đích)."
  },
  {
    "id": "BANK-150",
    "rawId": 150,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Giao thức nào sau đây là giao thức định tuyến?",
    "options": [
      {
        "key": "a",
        "text": "ICMP"
      },
      {
        "key": "b",
        "text": "UDP"
      },
      {
        "key": "c",
        "text": "OSPF"
      },
      {
        "key": "d",
        "text": "TCP"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Nhớ bộ tứ giao thức định tuyến kinh điển hay ra thi: RIP, IGRP, EIGRP, OSPF (còn ICMP là báo lỗi/ping, TCP/UDP là tầng Transport)."
  },
  {
    "id": "BANK-151",
    "rawId": 151,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "Nếu Host A muốn gửi gói tin đến Host B, địa chỉ nguồn sẽ ở trong khung nào khi nó rời khỏi Router R1?",
    "options": [
      {
        "key": "a",
        "text": "BB:BB:BB:BB:BB:BB"
      },
      {
        "key": "b",
        "text": "172.168.11.65"
      },
      {
        "key": "c",
        "text": "CC:CC:CC:CC:CC:CC"
      },
      {
        "key": "d",
        "text": "172.168.10.130"
      },
      {
        "key": "e",
        "text": "AA:AA:AA:AA:AA:AA"
      },
      {
        "key": "f",
        "text": "172.168.11.88"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [
      "img_331.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Hỏi \"địa chỉ nguồn trong **frame** khi rời khỏi thiết bị X\" → chắc chắn 100% là **MAC cổng ra của chính thiết bị X** (ở đây X là R1 → `CC:CC:CC:CC:CC:CC`)."
  },
  {
    "id": "BANK-152",
    "rawId": 152,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.3. DNS",
    "prompt": "DNS record nào ánh xạ từ hostname ra IP",
    "options": [
      {
        "key": "a",
        "text": "PTR"
      },
      {
        "key": "b",
        "text": "A"
      },
      {
        "key": "c",
        "text": "MX"
      },
      {
        "key": "d",
        "text": "CNAME"
      },
      {
        "key": "e",
        "text": "SOA"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "HTTP 80 / HTTPS 443; #Fragment không gửi lên Server; 4xx lỗi Client, 5xx lỗi Server; FTP 21/20 (Passive mặc định), FTPS 21/990, SFTP TCP 22, TFTP UDP 69. Mẹo liên quan: A = Address (Tên → IPv4); AAAA = IPv6; PTR = Pointer (IP → Tên)."
  },
  {
    "id": "BANK-153",
    "rawId": 153,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.3. DNS",
    "prompt": "DNS record nào được sử dụng khi phân giải từ IP ra tên miền?",
    "options": [
      {
        "key": "a",
        "text": "MX"
      },
      {
        "key": "b",
        "text": "PTR"
      },
      {
        "key": "c",
        "text": "A"
      },
      {
        "key": "d",
        "text": "CNAME"
      },
      {
        "key": "e",
        "text": "SOA"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "HTTP 80 / HTTPS 443; #Fragment không gửi lên Server; 4xx lỗi Client, 5xx lỗi Server; FTP 21/20 (Passive mặc định), FTPS 21/990, SFTP TCP 22, TFTP UDP 69. Mẹo liên quan: Nhớ cặp đối lập: Thuận (Tên → IP) = A; Ngược (IP → Tên) = PTR (Pointer - con trỏ ngược)."
  },
  {
    "id": "BANK-154",
    "rawId": 154,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.2. DHCP",
    "prompt": "Chức năng Reservation trong DHCP server cho phép thực hiện điều gì sau đây?",
    "options": [
      {
        "key": "a",
        "text": "Dùng để thiết lập địa chỉ Default gateway cho các máy tính trong một Scope"
      },
      {
        "key": "b",
        "text": "Dùng để cấp phát IP cố định cho một host dựa vào địa chỉ MAC của host đó"
      },
      {
        "key": "c",
        "text": "MX"
      },
      {
        "key": "d",
        "text": "Dùng để cấp phát IP cố định cho một host dựa vào Hostname của host đó"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DNS dùng UDP 53 (truy vấn thường) & TCP 53 (Zone Transfer); Đệ quy (Client↔Resolver) vs Lặp; A(v4), AAAA(v6), PTR(ngược), CNAME(bí danh), MX(mail, số nhỏ trước). Mẹo liên quan: Reservation = \"Đặt bàn trước theo biển số xe\" → Cấp IP cố định dựa vào địa chỉ MAC."
  },
  {
    "id": "BANK-155",
    "rawId": 155,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.2. DHCP",
    "prompt": "Chức năng RelayAgent trong dịch vụ DHCP cho phép thực hiện điều gì sau đây?",
    "options": [
      {
        "key": "a",
        "text": "Dùng để cấp phát IP cho một host ở cùng mạng với DHCP Server"
      },
      {
        "key": "b",
        "text": "Dùng để cấp phát IP cho một host dựa vào Hostname của host đó"
      },
      {
        "key": "c",
        "text": "Dùng để cấp phát IP cho một host ở mạng khác so với DHCP Server"
      },
      {
        "key": "d",
        "text": "Dùng để thiết lập địa chỉ  IP cố định cho một host dựa vào địa chỉ MAC của host đó"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DNS dùng UDP 53 (truy vấn thường) & TCP 53 (Zone Transfer); Đệ quy (Client↔Resolver) vs Lặp; A(v4), AAAA(v6), PTR(ngược), CNAME(bí danh), MX(mail, số nhỏ trước). Mẹo liên quan: Relay = \"Tiếp sức\" → Đứng giữa chuyển tiếp hộ gói xin IP sang mạng KHÁC (vượt qua Router)."
  },
  {
    "id": "BANK-156",
    "rawId": 156,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.2. DHCP",
    "prompt": "Thứ tự các gói tin trao đổi giữa DHCP client và DHCP server để xin cấp phát địa chỉ IP động là?",
    "options": [
      {
        "key": "a",
        "text": "DHCPOFFER,DHCPDISCOVER,  DHCPREQUEST, DHCPACK"
      },
      {
        "key": "b",
        "text": "DHCPREQUEST, DHCPDISCOVER,  DHCPOFFER, DHCPACK"
      },
      {
        "key": "c",
        "text": "DHCPDISCOVER, DHCPREQUEST, DHCPOFFER, DHCPACK"
      },
      {
        "key": "d",
        "text": "DHCPDISCOVER, DHCPOFFER, DHCPREQUEST, DHCPACK"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DNS dùng UDP 53 (truy vấn thường) & TCP 53 (Zone Transfer); Đệ quy (Client↔Resolver) vs Lặp; A(v4), AAAA(v6), PTR(ngược), CNAME(bí danh), MX(mail, số nhỏ trước). Mẹo liên quan: Nhớ tên cô bé hoạt hình **D-O-R-A**: Discover → Offer → Request → Ack."
  },
  {
    "id": "BANK-157",
    "rawId": 157,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.2. DHCP",
    "prompt": "Câu nào sau đây là đúng khi nói về gói tin DHCPDISCOVER?",
    "options": [
      {
        "key": "a",
        "text": "Địa chỉ MAC nguồn trong gói tin này là địa chỉ MAC của DHCP client"
      },
      {
        "key": "b",
        "text": "Địa chỉ MAC đích trong gói tin này là địa chỉ MAC của DHCP server"
      },
      {
        "key": "c",
        "text": "Địa chỉ IP đích trong gói tin này là địa chỉ IP của DHCP server"
      },
      {
        "key": "d",
        "text": "Địa chỉ MAC nguồn trong gói tin này là địa chỉ MAC của DHCP Server"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DNS dùng UDP 53 (truy vấn thường) & TCP 53 (Zone Transfer); Đệ quy (Client↔Resolver) vs Lặp; A(v4), AAAA(v6), PTR(ngược), CNAME(bí danh), MX(mail, số nhỏ trước). Mẹo liên quan: Discover là Client đi tìm → Nguồn là Client (MAC Client, IP 0.0.0.0), Đích là Broadcast toàn mạng."
  },
  {
    "id": "BANK-158",
    "rawId": 158,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.2. DHCP",
    "prompt": "Câu nào sau đây là đúng khi nói về gói tin DHCPOFFER?",
    "options": [
      {
        "key": "a",
        "text": "Địa chỉ MAC đích trong gói tin này là địa chỉ MAC của DHCP server"
      },
      {
        "key": "b",
        "text": "Địa chỉ IP đích trong gói tin này là địa chỉ IP của DHCP server"
      },
      {
        "key": "c",
        "text": "Địa chỉ MAC nguồn trong gói tin này là địa chỉ MAC của DHCP Server"
      },
      {
        "key": "d",
        "text": "Địa chỉ MAC nguồn trong gói tin này là địa chỉ MAC của DHCP client"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DNS dùng UDP 53 (truy vấn thường) & TCP 53 (Zone Transfer); Đệ quy (Client↔Resolver) vs Lặp; A(v4), AAAA(v6), PTR(ngược), CNAME(bí danh), MX(mail, số nhỏ trước). Mẹo liên quan: Ai gửi thì MAC nguồn là của người đó: Discover/Request → nguồn Client; Offer/Ack → nguồn Server."
  },
  {
    "id": "BANK-159",
    "rawId": 159,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.2. DHCP",
    "prompt": "Các thông số cấu hình nào trong DHCP Server là tham số tùy chọn khi cấu hình cấp phát địa chỉ IP cho các máy trong mạng?",
    "options": [
      {
        "key": "a",
        "text": "IP & Subnet Mask"
      },
      {
        "key": "b",
        "text": "Subnet Mask và DNS"
      },
      {
        "key": "c",
        "text": "IP và Default Gateway"
      },
      {
        "key": "d",
        "text": "Default Gateway và DNS"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DNS dùng UDP 53 (truy vấn thường) & TCP 53 (Zone Transfer); Đệ quy (Client↔Resolver) vs Lặp; A(v4), AAAA(v6), PTR(ngược), CNAME(bí danh), MX(mail, số nhỏ trước). Mẹo liên quan: Bắt buộc = IP + Subnet Mask (đủ để chạy trong LAN). Tùy chọn = Default Gateway (ra mạng ngoài) + DNS (đổi tên miền)."
  },
  {
    "id": "BANK-160",
    "rawId": 160,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.5. FTP & Email",
    "prompt": "Giao thức nào sau đây dùng để gửi email?",
    "options": [
      {
        "key": "a",
        "text": "NTP"
      },
      {
        "key": "b",
        "text": "SMTP"
      },
      {
        "key": "c",
        "text": "IMAP"
      },
      {
        "key": "d",
        "text": "ICMP"
      },
      {
        "key": "e",
        "text": "SNMP"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Nhớ mẹo chữ cái đầu: SMTP = Send Mail To People (gửi đi, TCP/25); đừng nhầm với SNMP (Network Management)."
  },
  {
    "id": "BANK-161",
    "rawId": 161,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.5. FTP & Email",
    "prompt": "Giao thức nào sau đây dùng để nhận email?",
    "options": [
      {
        "key": "a",
        "text": "NTP"
      },
      {
        "key": "b",
        "text": "ICMP"
      },
      {
        "key": "c",
        "text": "SNMP"
      },
      {
        "key": "d",
        "text": "SMTP"
      },
      {
        "key": "e",
        "text": "POP3"
      }
    ],
    "correctKeys": [
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Gửi mail = SMTP (25); Nhận mail = POP3 (110) hoặc IMAP (143)."
  },
  {
    "id": "BANK-162",
    "rawId": 162,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.5. FTP & Email",
    "prompt": "Trong FTP active, Server FTP dùng cổng nào để truyền dữ liệu đi cho client:",
    "options": [
      {
        "key": "a",
        "text": "23"
      },
      {
        "key": "b",
        "text": "22"
      },
      {
        "key": "c",
        "text": "21"
      },
      {
        "key": "d",
        "text": "20"
      },
      {
        "key": "e",
        "text": "1024"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": "Key Moodle: `21` *(Đúng kỹ thuật là **`20`** — xem Câu 173 & 175!)*.",
    "hint": "Gợi ý hướng tư duy: FTP: 21 = Điều khiển (Control), 20 = Dữ liệu (Data). Câu 162 là câu bị lỗi Key Moodle (Moodle chấm 21, kỹ thuật chuẩn là 20)."
  },
  {
    "id": "BANK-163",
    "rawId": 163,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.4. WEB (HTTP / HTTPS)",
    "prompt": "Dịch vụ web an toàn dùng cặp giao thức và cổng nào",
    "options": [
      {
        "key": "a",
        "text": "HTTPS/443"
      },
      {
        "key": "b",
        "text": "HTTP/443"
      },
      {
        "key": "c",
        "text": "HTTPS/81"
      },
      {
        "key": "d",
        "text": "HTTPS/8080"
      },
      {
        "key": "e",
        "text": "HTTPS/80"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "SMTP (25/587/465) gửi thư hỏi DNS MX; POP3 (110/995) tải về xóa server; IMAP (143/993) giữ server đồng bộ nhiều thiết bị; SPF+DKIM+DMARC chống giả mạo."
  },
  {
    "id": "BANK-164",
    "rawId": 164,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.2. DHCP",
    "prompt": "DHCP server sử dụng giao thức nào ở tầng transport và cổng bao nhiêu để lắng nghe các yêu cầu cung cấp địa chỉ IP từ DHCP client?",
    "options": [
      {
        "key": "a",
        "text": "TCP/23"
      },
      {
        "key": "b",
        "text": "UDP/67"
      },
      {
        "key": "c",
        "text": "TCP/68"
      },
      {
        "key": "d",
        "text": "TCP/67"
      },
      {
        "key": "e",
        "text": "UDP/23"
      },
      {
        "key": "f",
        "text": "UDP/68"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DNS dùng UDP 53 (truy vấn thường) & TCP 53 (Zone Transfer); Đệ quy (Client↔Resolver) vs Lặp; A(v4), AAAA(v6), PTR(ngược), CNAME(bí danh), MX(mail, số nhỏ trước). Mẹo liên quan: DHCP luôn dùng **UDP**: Server đứng trước = **67**, Client đứng sau = **68** (S-67, C-68)."
  },
  {
    "id": "BANK-165",
    "rawId": 165,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.2. DHCP",
    "prompt": "1)        DHCP server sử dụng giao thức nào ở tầng transport và cổng bao nhiêu để trả lời các thông tin cung cấp địa chỉ IP cho DHCP client?",
    "options": [
      {
        "key": "a",
        "text": "UDP/68"
      },
      {
        "key": "b",
        "text": "TCP/23"
      },
      {
        "key": "c",
        "text": "UDP/67"
      },
      {
        "key": "d",
        "text": "UDP/23"
      },
      {
        "key": "e",
        "text": "TCP/67"
      },
      {
        "key": "f",
        "text": "TCP/68"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DNS dùng UDP 53 (truy vấn thường) & TCP 53 (Zone Transfer); Đệ quy (Client↔Resolver) vs Lặp; A(v4), AAAA(v6), PTR(ngược), CNAME(bí danh), MX(mail, số nhỏ trước). Mẹo liên quan: Phân biệt Câu 164 vs 165: Server **lắng nghe** → UDP/67; Server **trả lời cho client** → UDP/68."
  },
  {
    "id": "BANK-166",
    "rawId": 166,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.2. DHCP",
    "prompt": "Thời điểm nào DHCP client sẽ liên lạc với DHCP server để gia hạn thời gian thuê địa chỉ IP?",
    "options": [
      {
        "key": "a",
        "text": "Khi hết thời gian thuê"
      },
      {
        "key": "b",
        "text": "50% thời gian thuê"
      },
      {
        "key": "c",
        "text": "DHCP client sẽ không cần liên lạc với DHCP server, địa chỉ IP được cấp một lần và sử dụng cho đến khi client chuyển tới một mạng khác"
      },
      {
        "key": "d",
        "text": "90% thời gian thuê"
      },
      {
        "key": "e",
        "text": "25% thời gian thuê"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DNS dùng UDP 53 (truy vấn thường) & TCP 53 (Zone Transfer); Đệ quy (Client↔Resolver) vs Lặp; A(v4), AAAA(v6), PTR(ngược), CNAME(bí danh), MX(mail, số nhỏ trước). Mẹo liên quan: Gia hạn DHCP: **50%** (T1 - gọi riêng Server cũ), **87.5%** (T2 - gọi cả làng Broadcast), **100%** (mất IP)."
  },
  {
    "id": "BANK-167",
    "rawId": 167,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.3. DNS",
    "prompt": "Câu nào sau đây mô tả đúng về phân giải thuận (forward lookup) trong DNS?",
    "options": [
      {
        "key": "a",
        "text": "Chuyển tiếp yêu cầu phân giải tên miền đến một DNS Server khác"
      },
      {
        "key": "b",
        "text": "Phân giải tên ra địa chỉ IP"
      },
      {
        "key": "c",
        "text": "Phân giải IP từ DNS cục bộ mà không cần sự giúp đỡ của các DNS khác"
      },
      {
        "key": "d",
        "text": "Phân giải IP ra tên"
      },
      {
        "key": "e",
        "text": ""
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "HTTP 80 / HTTPS 443; #Fragment không gửi lên Server; 4xx lỗi Client, 5xx lỗi Server; FTP 21/20 (Passive mặc định), FTPS 21/990, SFTP TCP 22, TFTP UDP 69. Mẹo liên quan: Forward Lookup = **Thuận** (Tên → IP, giống chiều gõ web hàng ngày); đừng nhầm với Forwarder (chuyển tiếp server)."
  },
  {
    "id": "BANK-168",
    "rawId": 168,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.3. DNS",
    "prompt": "Câu nào sau đây là đúng nhất về phân giải ngược (reverse lookup) trong DNS?",
    "options": [
      {
        "key": "a",
        "text": "Phân giải từ IP ra tên miền"
      },
      {
        "key": "b",
        "text": "Phân giải từ tên miền ra địa chỉ IP"
      },
      {
        "key": "c",
        "text": "Yêu cầu phân giải được chuyển đến cho một DNS server khác để phân giải"
      },
      {
        "key": "d",
        "text": "Yêu cầu phân giải ngược được thực hiện trên DNS server cục bộ mà không cần trợ giúp từ các DNS server khác"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "HTTP 80 / HTTPS 443; #Fragment không gửi lên Server; 4xx lỗi Client, 5xx lỗi Server; FTP 21/20 (Passive mặc định), FTPS 21/990, SFTP TCP 22, TFTP UDP 69. Mẹo liên quan: Reverse = Ngược → Từ **IP ra tên miền** (dùng bản ghi PTR)."
  },
  {
    "id": "BANK-169",
    "rawId": 169,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.3. DNS",
    "prompt": "DNS sử dụng giao thức và cổng nào cho các truy vấn trực tiếp?",
    "options": [
      {
        "key": "a",
        "text": "TCP/53"
      },
      {
        "key": "b",
        "text": "UDP/53"
      },
      {
        "key": "c",
        "text": "TCP/68"
      },
      {
        "key": "d",
        "text": "UDP/67"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "HTTP 80 / HTTPS 443; #Fragment không gửi lên Server; 4xx lỗi Client, 5xx lỗi Server; FTP 21/20 (Passive mặc định), FTPS 21/990, SFTP TCP 22, TFTP UDP 69. Mẹo liên quan: DNS luôn là cổng **53**: Truy vấn thường = **UDP/53** (nhanh); Chuyển Zone = **TCP/53** (tin cậy)."
  },
  {
    "id": "BANK-170",
    "rawId": 170,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.3. DNS",
    "prompt": "DNS sử dụng giao thức và cổng nào cho việc chuyển  tiếp các zone?",
    "options": [
      {
        "key": "a",
        "text": "TCP/53"
      },
      {
        "key": "b",
        "text": "UDP/53"
      },
      {
        "key": "c",
        "text": "UDP/67"
      },
      {
        "key": "d",
        "text": "TCP/68"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "HTTP 80 / HTTPS 443; #Fragment không gửi lên Server; 4xx lỗi Client, 5xx lỗi Server; FTP 21/20 (Passive mặc định), FTPS 21/990, SFTP TCP 22, TFTP UDP 69. Mẹo liên quan: Zone Transfer = truyền cả cơ sở dữ liệu lớn → cần tin cậy → chọn **TCP/53**."
  },
  {
    "id": "BANK-171",
    "rawId": 171,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.2. DHCP",
    "prompt": "Các thông số cấu hình nào trong DHCP Server là tham số tùy chọn khi cấu hình cấp phát địa chỉ IP cho các máy trong mạng?",
    "options": [
      {
        "key": "a",
        "text": "IP & Subnet Mask"
      },
      {
        "key": "b",
        "text": "IP và Default Gateway"
      },
      {
        "key": "c",
        "text": "Default Gateway và DNS"
      },
      {
        "key": "d",
        "text": "Subnet Mask và DNS"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DNS dùng UDP 53 (truy vấn thường) & TCP 53 (Zone Transfer); Đệ quy (Client↔Resolver) vs Lặp; A(v4), AAAA(v6), PTR(ngược), CNAME(bí danh), MX(mail, số nhỏ trước). Mẹo liên quan: Bắt buộc = IP + Subnet Mask (đủ để chạy trong LAN). Tùy chọn = Default Gateway (ra mạng ngoài) + DNS (đổi tên miền)."
  },
  {
    "id": "BANK-172",
    "rawId": 172,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.5. FTP & Email",
    "prompt": "Trong FTP passive, sau khi Server xác nhận yêu cầu truyền dữ liệu được gửi từ port N của Client thì:",
    "options": [
      {
        "key": "a",
        "text": "Client mở port N+1 để nhận dữ liệu từ Server."
      },
      {
        "key": "b",
        "text": "Server dùng port 20 để truyền dữ liệu cho Client."
      },
      {
        "key": "c",
        "text": "Server dùng port N+1 để truyền dữ liệu cho Client."
      },
      {
        "key": "d",
        "text": "Client mở port 20 để nhận dữ liệu từ Server."
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Nhớ phân biệt Active vs Passive theo đề: **Active** → Server dùng **port 20** (Câu 175); **Passive** → Client mở **port N+1** (Câu 172)."
  },
  {
    "id": "BANK-173",
    "rawId": 173,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.5. FTP & Email",
    "prompt": "FTP sử dụng giao thức và cổng nào cho việc truyền dữ liệu?",
    "options": [
      {
        "key": "a",
        "text": "UDP/20"
      },
      {
        "key": "b",
        "text": "UDP/21"
      },
      {
        "key": "c",
        "text": "TCP/21"
      },
      {
        "key": "d",
        "text": "TCP/20"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: FTP dùng **TCP**: 20 = Dữ liệu (số chẵn nhỏ hơn = hàng hóa), 21 = Điều khiển/Chỉ thị (lệnh)."
  },
  {
    "id": "BANK-174",
    "rawId": 174,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.5. FTP & Email",
    "prompt": "FTP sử dụng giao thức và cổng nào cho việc truyền các chỉ thị?",
    "options": [
      {
        "key": "a",
        "text": "UDP/21"
      },
      {
        "key": "b",
        "text": "TCP/21"
      },
      {
        "key": "c",
        "text": "TCP/20"
      },
      {
        "key": "d",
        "text": "UDP/20"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Nhớ nhanh: **21 = Chỉ thị (Control)** (Server luôn lắng nghe sẵn ở 21), **20 = Dữ liệu (Data)**."
  },
  {
    "id": "BANK-175",
    "rawId": 175,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.5. FTP & Email",
    "prompt": "Trong FTP active, sau khi Server xác nhận yêu cầu truyền dữ liệu được gửi từ port N của Client thì:",
    "options": [
      {
        "key": "a",
        "text": "Client mở port N+1 để nhận dữ liệu từ Server."
      },
      {
        "key": "b",
        "text": "Server dùng port 20 để truyền dữ liệu cho Client."
      },
      {
        "key": "c",
        "text": "Server dùng port N+1 để truyền dữ liệu cho Client."
      },
      {
        "key": "d",
        "text": "Client mở port N+1 để nhận dữ liệu từ Server."
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Active = Server **chủ động** bắn dữ liệu từ **port 20** (đối chiếu với Câu 162 và 173 cùng khẳng định port 20 truyền dữ liệu)."
  },
  {
    "id": "BANK-176",
    "rawId": 176,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.4. WEB (HTTP / HTTPS)",
    "prompt": "Phương thức nào trong giao thức HTTP được dùng khi Client gửi thông tin lên cho   Server để xử lý dữ liệu",
    "options": [
      {
        "key": "a",
        "text": "GET"
      },
      {
        "key": "b",
        "text": "OPTION"
      },
      {
        "key": "c",
        "text": "PUT"
      },
      {
        "key": "d",
        "text": "POST"
      },
      {
        "key": "e",
        "text": "HEAD"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "SMTP (25/587/465) gửi thư hỏi DNS MX; POP3 (110/995) tải về xóa server; IMAP (143/993) giữ server đồng bộ nhiều thiết bị; SPF+DKIM+DMARC chống giả mạo. Mẹo liên quan: Gửi dữ liệu lên Server để xử lý (submit form) → **POST**; Lấy trang web về → **GET**; Kiểm tra tồn tại → **HEAD**."
  },
  {
    "id": "BANK-177",
    "rawId": 177,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.4. WEB (HTTP / HTTPS)",
    "prompt": "Phương thức nào trong giao thức HTTP được dùng khi Client muốn kiểm tra một đối tượng có tồn tại trên Server hay không",
    "options": [
      {
        "key": "a",
        "text": "OPTION"
      },
      {
        "key": "b",
        "text": "POST"
      },
      {
        "key": "c",
        "text": "GET"
      },
      {
        "key": "d",
        "text": "HEAD"
      },
      {
        "key": "e",
        "text": "PUT"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "SMTP (25/587/465) gửi thư hỏi DNS MX; POP3 (110/995) tải về xóa server; IMAP (143/993) giữ server đồng bộ nhiều thiết bị; SPF+DKIM+DMARC chống giả mạo. Mẹo liên quan: HEAD = chỉ lấy cái \"đầu\" (Header) để **kiểm tra tồn tại** và thông số mà không cần tải thân (Body)."
  },
  {
    "id": "BANK-178",
    "rawId": 178,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.3. DNS",
    "prompt": "DNS record nào dùng để xác định máy chủ mail cho một tên miền?",
    "options": [
      {
        "key": "a",
        "text": "CNAME"
      },
      {
        "key": "b",
        "text": "SOA"
      },
      {
        "key": "c",
        "text": "MX"
      },
      {
        "key": "d",
        "text": "AAA"
      },
      {
        "key": "e",
        "text": "PTR"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "HTTP 80 / HTTPS 443; #Fragment không gửi lên Server; 4xx lỗi Client, 5xx lỗi Server; FTP 21/20 (Passive mặc định), FTPS 21/990, SFTP TCP 22, TFTP UDP 69. Mẹo liên quan: **M**X = **M**ail e**X**change → Thấy máy chủ Mail là chọn ngay **MX**."
  },
  {
    "id": "BANK-179",
    "rawId": 179,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.1. Workgroup, Domain & Active Directory (AD DS)",
    "prompt": "Mô hình Workgroup sử dụng user đăng nhập là",
    "options": [
      {
        "key": "a",
        "text": "Local user"
      },
      {
        "key": "b",
        "text": "Domain user"
      },
      {
        "key": "c",
        "text": "Bất kì"
      },
      {
        "key": "d",
        "text": "Anonymous"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Workgroup (SAM/NTLM) vs Domain (AD NTDS.dit / Kerberos SSO — Windows Home không join được); AD cần DNS bản ghi SRV; 5 FSMO = 2 Forest + 3 Domain."
  },
  {
    "id": "BANK-180",
    "rawId": 180,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.1. Workgroup, Domain & Active Directory (AD DS)",
    "prompt": "Thành phần nào không thuộc kiến trúc logic của Active Directory",
    "options": [
      {
        "key": "a",
        "text": "Organizational Units (OU)"
      },
      {
        "key": "b",
        "text": "Domain Tree"
      },
      {
        "key": "c",
        "text": "Object"
      },
      {
        "key": "d",
        "text": "Domain controller"
      },
      {
        "key": "e",
        "text": "Domain"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Workgroup (SAM/NTLM) vs Domain (AD NTDS.dit / Kerberos SSO — Windows Home không join được); AD cần DNS bản ghi SRV; 5 FSMO = 2 Forest + 3 Domain."
  },
  {
    "id": "BANK-181",
    "rawId": 181,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.1. Workgroup, Domain & Active Directory (AD DS)",
    "prompt": "Thành phần nào thuộc kiến trúc vật lý của Active Directory",
    "options": [
      {
        "key": "a",
        "text": "Domain"
      },
      {
        "key": "b",
        "text": "Object"
      },
      {
        "key": "c",
        "text": "Organizational Units (OU)"
      },
      {
        "key": "d",
        "text": "Site"
      },
      {
        "key": "e",
        "text": "Domain Tree"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Workgroup (SAM/NTLM) vs Domain (AD NTDS.dit / Kerberos SSO — Windows Home không join được); AD cần DNS bản ghi SRV; 5 FSMO = 2 Forest + 3 Domain. Mẹo liên quan: Vật lý AD = **Site + DC** (nhớ ghép Câu 180 & 181: 180 hỏi cái KHÔNG thuộc logic → DC; 181 hỏi cái THUỘC vật lý → Site)."
  },
  {
    "id": "BANK-182",
    "rawId": 182,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.1. Workgroup, Domain & Active Directory (AD DS)",
    "prompt": "Organizational Units (OU) có thể chứa gì?",
    "options": [
      {
        "key": "a",
        "text": "Forest"
      },
      {
        "key": "b",
        "text": "Domain Controller"
      },
      {
        "key": "c",
        "text": "Domain Tree"
      },
      {
        "key": "d",
        "text": "Objects"
      },
      {
        "key": "e",
        "text": "Domain"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Workgroup (SAM/NTLM) vs Domain (AD NTDS.dit / Kerberos SSO — Windows Home không join được); AD cần DNS bản ghi SRV; 5 FSMO = 2 Forest + 3 Domain. Mẹo liên quan: Nhớ tháp phân cấp AD: Forest > Tree > Domain > **OU > Objects**."
  },
  {
    "id": "BANK-183",
    "rawId": 183,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.1. Workgroup, Domain & Active Directory (AD DS)",
    "prompt": "Dịch vụ nào sẽ lưu trữ thông tin về các đối tượng trong domain",
    "options": [
      {
        "key": "a",
        "text": "Active Directory Lightweight Directory Services (AD LDS)"
      },
      {
        "key": "b",
        "text": "Active Directory Rights Management Services (AD RMS)"
      },
      {
        "key": "c",
        "text": "Active Directory Domain Services ADDS"
      },
      {
        "key": "d",
        "text": "Active Directory Federation Services (AD FS)"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Workgroup (SAM/NTLM) vs Domain (AD NTDS.dit / Kerberos SSO — Windows Home không join được); AD cần DNS bản ghi SRV; 5 FSMO = 2 Forest + 3 Domain. Mẹo liên quan: Thấy \"lưu trữ thông tin về các đối tượng trong **domain**\" → chọn ngay **AD DS** (Active Directory **Domain** Services)."
  },
  {
    "id": "BANK-184",
    "rawId": 184,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.2. User Profile, Roaming Profile & Chia sẻ thư mục (Share)",
    "prompt": "Khi Roamming profile cho user đến máy DC1, lưu trong thư mục đã chia sẻ Homedir. Câu lệnh là",
    "options": [
      {
        "key": "a",
        "text": "\\\\DC1\\Homedir\\%Username%"
      },
      {
        "key": "b",
        "text": "\\\\DC1\\Homedir\\User"
      },
      {
        "key": "c",
        "text": "\\\\DC1\\Homedir\\%User%"
      },
      {
        "key": "d",
        "text": "\\\\DC1\\Homedir\\Username"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Share chỉ áp dụng qua mạng; NTFS áp cả cục bộ lẫn qua mạng (Allow cộng dồn, Deny thắng Allow); qua mạng lấy quyền CHẶT HƠN; Copy/Move NTFS: chỉ Move cùng phân vùng giữ quyền! Mẹo liên quan: Biến môi trường tên đăng nhập trong Windows luôn là **`%Username%`** (có đầy đủ chữ `name` và cặp `%...%`)."
  },
  {
    "id": "BANK-185",
    "rawId": 185,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.3. Quyền NTFS, Copy/Move & Tính quyền hiệu lực",
    "prompt": "Jery vừa thuộc nhóm Marketing và nhóm Accounting, user Jery có quyền Read thư mục D:\\Data. Trong khi đó, nhóm Marketing có quyền\nWrite thư mục D:\\Data, nhưng nhóm Accounting bị cấm quyền Write file D:\\Data\\vb2.txt. Vậy Jery có quyền gì trên file vb2.txt:",
    "options": [
      {
        "key": "a",
        "text": "Không có quyền gì"
      },
      {
        "key": "b",
        "text": "Read và Write"
      },
      {
        "key": "c",
        "text": "Read"
      },
      {
        "key": "d",
        "text": "Write"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": "Key Moodle Câu 185: `Không có quyền gì`, Câu 196: `Read & Write` | **Đúng kỹ thuật: `Read`** *(Deny Write chỉ hủy Write, vẫn còn Read)*.",
    "hint": "GPO áp dụng theo LSDOU (Local → Site → Domain → OU): áp SAU ghi đè TRƯỚC; Enforced thắng Block Inheritance; Container Users/Computers không link được GPO. Mẹo liên quan: Công thức NTFS: **(Tổng Allow) − (Tổng Deny) = Hiệu lực**. Ở đây `(Read + Write) − Write = Read`!"
  },
  {
    "id": "BANK-186",
    "rawId": 186,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.3. Quyền NTFS, Copy/Move & Tính quyền hiệu lực",
    "prompt": "Quyền nào là quyền cơ bản trên NTFS",
    "options": [
      {
        "key": "a",
        "text": "Take Ownership"
      },
      {
        "key": "b",
        "text": "Modify"
      },
      {
        "key": "c",
        "text": "Synchronize"
      },
      {
        "key": "d",
        "text": "Delete"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "GPO áp dụng theo LSDOU (Local → Site → Domain → OU): áp SAU ghi đè TRƯỚC; Enforced thắng Block Inheritance; Container Users/Computers không link được GPO. Mẹo liên quan: Nhớ 6 quyền **Cơ bản** NTFS: Full Control, **Modify**, Read & Execute, List Folder Contents, Read, Write."
  },
  {
    "id": "BANK-187",
    "rawId": 187,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.3. Quyền NTFS, Copy/Move & Tính quyền hiệu lực",
    "prompt": "Quyền nào là quyền đặc biệt trên NTFS",
    "options": [
      {
        "key": "a",
        "text": "Synchronize"
      },
      {
        "key": "b",
        "text": "Take Ownership"
      },
      {
        "key": "c",
        "text": "Modify"
      },
      {
        "key": "d",
        "text": "Delete"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "GPO áp dụng theo LSDOU (Local → Site → Domain → OU): áp SAU ghi đè TRƯỚC; Enforced thắng Block Inheritance; Container Users/Computers không link được GPO."
  },
  {
    "id": "BANK-188",
    "rawId": 188,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.3. Quyền NTFS, Copy/Move & Tính quyền hiệu lực",
    "prompt": "Khi copy file và thư mục trong cùng phân vùng NTFS thì:",
    "options": [
      {
        "key": "a",
        "text": "Các quyền bị xóa bỏ"
      },
      {
        "key": "b",
        "text": "Có toàn quyền ở thư mục đích chứa chúng"
      },
      {
        "key": "c",
        "text": "Các file và thư mục vẫn giữ nguyên quyền đã được thiết lập"
      },
      {
        "key": "d",
        "text": "Các file và thư mục có quyền của thư mục đích chứa chúng"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": "Key Moodle: `Giữ nguyên quyền đã được thiết lập` | **Đúng kỹ thuật: `Có quyền của thư mục đích chứa chúng`** *(Copy LUÔN kế thừa quyền thư mục đích; chỉ Move cùng phân vùng mới giữ nguyên quyền — xem Câu 374 & 375!)*.",
    "hint": "GPO áp dụng theo LSDOU (Local → Site → Domain → OU): áp SAU ghi đè TRƯỚC; Enforced thắng Block Inheritance; Container Users/Computers không link được GPO. Mẹo liên quan: Thần chú NTFS: **\"3 Đích — 1 Giữ\"**. Chỉ duy nhất **MOVE cùng phân vùng** mới GIỮ nguyên quyền; cứ thấy **COPY** là 100% lấy quyền **ĐÍCH**!"
  },
  {
    "id": "BANK-189",
    "rawId": 189,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.3. Quyền NTFS, Copy/Move & Tính quyền hiệu lực",
    "prompt": "Khi copy file và thư mục từ phân vùng NTFS này sang một phân vùng NTFS khác thì",
    "options": [
      {
        "key": "a",
        "text": "Các file và thư mục vẫn giữ nguyên quyền đã được thiết lập"
      },
      {
        "key": "b",
        "text": "Các file và thư mục có quyền của thư mục đích chứa chúng"
      },
      {
        "key": "c",
        "text": "Các quyền bị xóa bỏ"
      },
      {
        "key": "d",
        "text": "Có toàn quyền ở thư mục đích chứa chúng"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "GPO áp dụng theo LSDOU (Local → Site → Domain → OU): áp SAU ghi đè TRƯỚC; Enforced thắng Block Inheritance; Container Users/Computers không link được GPO. Mẹo liên quan: Cứ thấy chữ **Copy** (cùng hay khác phân vùng NTFS) → luôn chọn **có quyền của thư mục đích**."
  },
  {
    "id": "BANK-190",
    "rawId": 190,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.3. Quyền NTFS, Copy/Move & Tính quyền hiệu lực",
    "prompt": "Khi di chuyển file và thư mục từ phân vùng NTFS này sang một phân vùng NTFS khác thì",
    "options": [
      {
        "key": "a",
        "text": "Các file và thư mục vẫn giữ nguyên quyền đã được thiết lập"
      },
      {
        "key": "b",
        "text": "Các quyền bị xóa bỏ"
      },
      {
        "key": "c",
        "text": "Có toàn quyền ở thư mục đích chứa chúng"
      },
      {
        "key": "d",
        "text": "Các file và thư mục có quyền của thư mục đích chứa chúng"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "GPO áp dụng theo LSDOU (Local → Site → Domain → OU): áp SAU ghi đè TRƯỚC; Enforced thắng Block Inheritance; Container Users/Computers không link được GPO. Mẹo liên quan: Khác phân vùng = tạo mới vật lý → Dù Copy hay Move đều lấy **quyền thư mục đích**."
  },
  {
    "id": "BANK-191",
    "rawId": 191,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.1. Workgroup, Domain & Active Directory (AD DS)",
    "prompt": "Máy chủ DC là",
    "options": [
      {
        "key": "a",
        "text": "Máy chủ quản lý user và computer"
      },
      {
        "key": "b",
        "text": "Máy chủ cung cấp các dịch vụ và quản lý toàn bộ mạng"
      },
      {
        "key": "c",
        "text": "Máy chủ các tài nguyên trong mạng công ty"
      },
      {
        "key": "d",
        "text": "Máy chủ quản lý miền"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Workgroup (SAM/NTLM) vs Domain (AD NTDS.dit / Kerberos SSO — Windows Home không join được); AD cần DNS bản ghi SRV; 5 FSMO = 2 Forest + 3 Domain."
  },
  {
    "id": "BANK-192",
    "rawId": 192,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.2. User Profile, Roaming Profile & Chia sẻ thư mục (Share)",
    "prompt": "Để truy cập thư mục Data được share ẩn trên PC01, sử dụng lệnh",
    "options": [
      {
        "key": "a",
        "text": "\\\\Data"
      },
      {
        "key": "b",
        "text": "\\\\PC01\\Data$"
      },
      {
        "key": "c",
        "text": "\\\\PC01/Data"
      },
      {
        "key": "d",
        "text": "\\\\Data$"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": "Key Moodle: `\\\\Data$` | **Đúng kỹ thuật: `\\\\PC01\\Data$`**",
    "hint": "Share chỉ áp dụng qua mạng; NTFS áp cả cục bộ lẫn qua mạng (Allow cộng dồn, Deny thắng Allow); qua mạng lấy quyền CHẶT HƠN; Copy/Move NTFS: chỉ Move cùng phân vùng giữ quyền! Mẹo liên quan: Đường dẫn mạng Windows luôn là `\\\\Tên_máy\\Tên_Share` (dấu `\\`), share ẩn thêm `$` ở cuối → `\\\\PC01\\Data$`."
  },
  {
    "id": "BANK-193",
    "rawId": 193,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.3. Quyền NTFS, Copy/Move & Tính quyền hiệu lực",
    "prompt": "User u1 phân quyền NTFS bị cấm truy xuất tới thư mục Data, biết thư mục Data được chia sẻ cho nhóm Everyone với quyền Read, lúc này u1\ncó quyền gì?",
    "options": [
      {
        "key": "a",
        "text": "u1 có thể đọc dữ liệu trong thư mục Data"
      },
      {
        "key": "b",
        "text": "u1 không thể truy xuất thư mục chia sẻ Data"
      },
      {
        "key": "c",
        "text": "u1 có thể truy xuất thư mục chia sẻ Data, nhưng chỉ có quyền đọc"
      },
      {
        "key": "d",
        "text": "u1 có toàn quyền truy xuất thư mục chia sẻ Data"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": "Key Moodle: `u1 có thể đọc dữ liệu` | **Đúng kỹ thuật: `u1 không thể truy xuất thư mục chia sẻ Data`** *(Deny/chặt hơn thắng)*.",
    "hint": "GPO áp dụng theo LSDOU (Local → Site → Domain → OU): áp SAU ghi đè TRƯỚC; Enforced thắng Block Inheritance; Container Users/Computers không link được GPO. Mẹo liên quan: Truy cập qua mạng = **Giao (Share, NTFS) → Chọn quyền CHẶT hơn**. Đã dính NTFS cấm thì Share mở rộng mấy cũng **không vào được**!"
  },
  {
    "id": "BANK-194",
    "rawId": 194,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.3. Quyền NTFS, Copy/Move & Tính quyền hiệu lực",
    "prompt": "User u1 thuộc 2 group g1 và g2, g1 có quyền list, read & execute trên thư mục Data, g2 bị cấm quyền truy xuất thư mục Data. Quyền của u1\nlà",
    "options": [
      {
        "key": "a",
        "text": "u1 có quyền truy xuất thư mục Data"
      },
      {
        "key": "b",
        "text": "u1 không có quyền truy xuất thư mục Data"
      },
      {
        "key": "c",
        "text": "u1 chỉ có thể xem nội dung thư mục Data, nhưng không mở được các file trên thư mục này"
      },
      {
        "key": "d",
        "text": "u1 có thể đọc và thực thi các tập tin chương trình đặt trong thư mục Data"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": "Key Moodle: `chỉ xem nội dung...` | **Đúng kỹ thuật: `u1 không có quyền truy xuất thư mục Data`** *(Deny thắng Allow)*.",
    "hint": "GPO áp dụng theo LSDOU (Local → Site → Domain → OU): áp SAU ghi đè TRƯỚC; Enforced thắng Block Inheritance; Container Users/Computers không link được GPO. Mẹo liên quan: Một user thuộc 10 nhóm cho phép nhưng chỉ cần dính **1 nhóm bị CẤM (Deny)** là **bị chặn ngay lập tức**!"
  },
  {
    "id": "BANK-195",
    "rawId": 195,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.1. Workgroup, Domain & Active Directory (AD DS)",
    "prompt": "Trong môi trường Microsoft, mô hình nào có các thông tin người dùng được lưu trữ tập trung và người dùng phải chứng thực khi đăng nhập\nvào mạng:",
    "options": [
      {
        "key": "a",
        "text": "Server"
      },
      {
        "key": "b",
        "text": "Workgroup"
      },
      {
        "key": "c",
        "text": "Domain"
      },
      {
        "key": "d",
        "text": "Client"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": "Key Moodle: `Server` | **Đúng kỹ thuật: `Domain`**.",
    "hint": "Workgroup (SAM/NTLM) vs Domain (AD NTDS.dit / Kerberos SSO — Windows Home không join được); AD cần DNS bản ghi SRV; 5 FSMO = 2 Forest + 3 Domain. Mẹo liên quan: Môi trường Microsoft chỉ có 2 mô hình đối lập: Phân tán = **Workgroup**; Tập trung + chứng thực = **Domain**."
  },
  {
    "id": "BANK-196",
    "rawId": 196,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.3. Quyền NTFS, Copy/Move & Tính quyền hiệu lực",
    "prompt": "Jery vừa thuộc nhóm Marketing và nhóm Accounting, user Jery có quyền Read thư mục D:\\Dat. Trong khi đó, nhóm Marketing có quyền\nWrite thư mục D:\\Data, nhưng nhóm Accounting bị cấm quyền Write file D:\\Data\\vb2.txt. Vậy Jery có quyền gì trên file vb2.txt:",
    "options": [
      {
        "key": "a",
        "text": "Không có quyền gì cả"
      },
      {
        "key": "b",
        "text": "Read & Write"
      },
      {
        "key": "c",
        "text": "Write"
      },
      {
        "key": "d",
        "text": "Read"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": "Key Moodle Câu 185: `Không có quyền gì`, Câu 196: `Read & Write` | **Đúng kỹ thuật: `Read`** *(Deny Write chỉ hủy Write, vẫn còn Read)*.",
    "hint": "GPO áp dụng theo LSDOU (Local → Site → Domain → OU): áp SAU ghi đè TRƯỚC; Enforced thắng Block Inheritance; Container Users/Computers không link được GPO. Mẹo liên quan: Cộng hết Allow (`Read + Write`), rồi trừ đúng quyền bị Deny (`− Write`) → còn nguyên **`Read`**."
  },
  {
    "id": "BANK-197",
    "rawId": 197,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.3. Quyền NTFS, Copy/Move & Tính quyền hiệu lực",
    "prompt": "Quyền nào là quyền đặc biệt trên NTFS",
    "options": [
      {
        "key": "a",
        "text": "Take Ownership"
      },
      {
        "key": "b",
        "text": "Modify"
      },
      {
        "key": "c",
        "text": "Write"
      },
      {
        "key": "d",
        "text": "Execute"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": "Key Moodle: `Execute` | **Đúng kỹ thuật: `Take Ownership`**",
    "hint": "GPO áp dụng theo LSDOU (Local → Site → Domain → OU): áp SAU ghi đè TRƯỚC; Enforced thắng Block Inheritance; Container Users/Computers không link được GPO. Mẹo liên quan: Hỏi quyền **đặc biệt** NTFS → luôn chọn **Take Ownership** (nhớ đối chiếu Câu 187 và cảnh giác lỗi Key Moodle ở Câu 197)."
  },
  {
    "id": "BANK-198",
    "rawId": 198,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.3. Quyền NTFS, Copy/Move & Tính quyền hiệu lực",
    "prompt": "Quyền nào là quyền cơ bản trên NTFS",
    "options": [
      {
        "key": "a",
        "text": "Modify"
      },
      {
        "key": "b",
        "text": "Take Ownership"
      },
      {
        "key": "c",
        "text": "Synchronize"
      },
      {
        "key": "d",
        "text": "Delete"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": "Key Moodle: `Take Ownership` | **Đúng kỹ thuật: `Modify`**",
    "hint": "GPO áp dụng theo LSDOU (Local → Site → Domain → OU): áp SAU ghi đè TRƯỚC; Enforced thắng Block Inheritance; Container Users/Computers không link được GPO."
  },
  {
    "id": "BANK-199",
    "rawId": 199,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.2. User Profile, Roaming Profile & Chia sẻ thư mục (Share)",
    "prompt": "Trong Windows, User Profile là nơi",
    "options": [
      {
        "key": "a",
        "text": "Là nơi lưu tất cả các thuộc tính của user"
      },
      {
        "key": "b",
        "text": "Lưu tất cả các thông tin liên quan đến user (desktop, start menu...)"
      },
      {
        "key": "c",
        "text": "Là thư mục gốc của user khi đăng nhập"
      },
      {
        "key": "d",
        "text": "Các user khác có thể đọc thư mục này"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": "Key Moodle: `Là thư mục gốc của user khi đăng nhập` | **Đúng kỹ thuật: `Lưu tất cả các thông tin liên quan đến user (desktop, start menu...)`**",
    "hint": "Share chỉ áp dụng qua mạng; NTFS áp cả cục bộ lẫn qua mạng (Allow cộng dồn, Deny thắng Allow); qua mạng lấy quyền CHẶT HƠN; Copy/Move NTFS: chỉ Move cùng phân vùng giữ quyền! Mẹo liên quan: User Profile = \"Hồ sơ cá nhân hóa\" → thấy từ khóa **(desktop, start menu...)** là chọn ngay!"
  },
  {
    "id": "BANK-200",
    "rawId": 200,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.2. User Profile, Roaming Profile & Chia sẻ thư mục (Share)",
    "prompt": "Máy PC01 chia sẻ thư mục Shared với tên là Shared_PC01, máy trong LAN có thể truy cập trực tiếp thư mục này bằng lệnh",
    "options": [
      {
        "key": "a",
        "text": "\\\\PC01\\shared_pc01"
      },
      {
        "key": "b",
        "text": "\\\\PC01/SharedShared_PC01"
      },
      {
        "key": "c",
        "text": "\\\\PC01\\Shared"
      },
      {
        "key": "d",
        "text": "\\\\PC01"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": "Key Moodle: `\\\\PC01` | **Đúng kỹ thuật: `\\\\PC01\\shared_pc01`**",
    "hint": "Share chỉ áp dụng qua mạng; NTFS áp cả cục bộ lẫn qua mạng (Allow cộng dồn, Deny thắng Allow); qua mạng lấy quyền CHẶT HƠN; Copy/Move NTFS: chỉ Move cùng phân vùng giữ quyền! Mẹo liên quan: Truy cập trực tiếp qua mạng luôn dùng **Tên chia sẻ (Share Name)** sau `\\\\Tên_máy\\`, không dùng tên thư mục gốc trên đĩa!"
  },
  {
    "id": "BANK-201",
    "rawId": 201,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.2. User Profile, Roaming Profile & Chia sẻ thư mục (Share)",
    "prompt": "Để share ẩn một thư mục ta thêm",
    "options": [
      {
        "key": "a",
        "text": "Chữ $ vào sau tên chia sẻ"
      },
      {
        "key": "b",
        "text": "Chữ $ vào trước tên chia sẻ"
      },
      {
        "key": "c",
        "text": "Chữ & vào trước tên chia sẻ"
      },
      {
        "key": "d",
        "text": "Chữ & vào sau tên chia sẻ"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": "Key Moodle: `Chữ & vào sau tên chia sẻ` | **Đúng kỹ thuật: `Chữ $ vào sau tên chia sẻ`**",
    "hint": "Share chỉ áp dụng qua mạng; NTFS áp cả cục bộ lẫn qua mạng (Allow cộng dồn, Deny thắng Allow); qua mạng lấy quyền CHẶT HƠN; Copy/Move NTFS: chỉ Move cùng phân vùng giữ quyền! Mẹo liên quan: Share ẩn Windows = thêm **`$` (đô la)** vào **SAU** tên (nhớ luôn các ổ đĩa ẩn mặc định `C$`, `D$`, `ADMIN$`)."
  },
  {
    "id": "BANK-202",
    "rawId": 202,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.2. User Profile, Roaming Profile & Chia sẻ thư mục (Share)",
    "prompt": "Quyền change trên thư mục chia sẻ không được làm gì?",
    "options": [
      {
        "key": "a",
        "text": "Tạo thư mục, tập tin"
      },
      {
        "key": "b",
        "text": "Gán, rút quyền sở hữu"
      },
      {
        "key": "c",
        "text": "Thay đổi thuộc tính"
      },
      {
        "key": "d",
        "text": "Xóa thư mục, tập tin"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": "Key Moodle: `Tạo thư mục, tập tin` | **Đúng kỹ thuật: `Gán, rút quyền sở hữu`**",
    "hint": "Share chỉ áp dụng qua mạng; NTFS áp cả cục bộ lẫn qua mạng (Allow cộng dồn, Deny thắng Allow); qua mạng lấy quyền CHẶT HƠN; Copy/Move NTFS: chỉ Move cùng phân vùng giữ quyền! Mẹo liên quan: Share **Change** làm được hết (Đọc, Tạo, Sửa, Đổi thuộc tính, Xóa) — chỉ **KHÔNG** được động vào **Quyền & Sở hữu** (dành riêng cho Full Control)."
  },
  {
    "id": "BANK-203",
    "rawId": 203,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.3. Quyền NTFS, Copy/Move & Tính quyền hiệu lực",
    "prompt": "Thư mục Data được phân quyền cho user u1 như sau:\nShare permission: Full control. NTFS permission: Deny write\nVậy quyền u1 trên Data là",
    "options": [
      {
        "key": "a",
        "text": "Thay đổi nội dung file trong Data"
      },
      {
        "key": "b",
        "text": "Tạo một folder trong Data"
      },
      {
        "key": "c",
        "text": "Chỉ đọc được nội dung Data"
      },
      {
        "key": "d",
        "text": "Tạo một file trong thư mục con của Data"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": "Key Moodle: `Tạo một file trong thư mục con của Data` | **Đúng kỹ thuật: `Chỉ đọc được nội dung Data`** *(nếu có NTFS Read, bị cấm mọi hành động ghi/tạo file/folder)*.",
    "hint": "GPO áp dụng theo LSDOU (Local → Site → Domain → OU): áp SAU ghi đè TRƯỚC; Enforced thắng Block Inheritance; Container Users/Computers không link được GPO. Mẹo liên quan: Đã dính NTFS **Deny Write** thì mọi hành động **Sửa file / Tạo folder / Tạo file (kể cả trong thư mục con)** đều bị CẤM sạch → loại ngay 3 đáp án ghi, chọn **Chỉ đọc**."
  },
  {
    "id": "BANK-204",
    "rawId": 204,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.2. User Profile, Roaming Profile & Chia sẻ thư mục (Share)",
    "prompt": "Các quyền trên thư mục chia sẻ là:",
    "options": [
      {
        "key": "a",
        "text": "Read, write, execute"
      },
      {
        "key": "b",
        "text": "Full control, read, change"
      },
      {
        "key": "c",
        "text": "Full control, read, write, execute"
      },
      {
        "key": "d",
        "text": "Full control, read, write"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": "Key Moodle: `Full control, read, write` | **Đúng kỹ thuật: `Full control, read, change`**",
    "hint": "Share chỉ áp dụng qua mạng; NTFS áp cả cục bộ lẫn qua mạng (Allow cộng dồn, Deny thắng Allow); qua mạng lấy quyền CHẶT HƠN; Copy/Move NTFS: chỉ Move cùng phân vùng giữ quyền! Mẹo liên quan: Share Permissions chỉ có bộ 3 **F - C - R**: **Full control, Change, Read** (không hề có chữ Write!)."
  },
  {
    "id": "BANK-205",
    "rawId": 205,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "6.2. Firewall, IDS, Giám sát mạng (SNMP) & Bảo mật Switch",
    "prompt": "Giao thức nào sau đây được sử dụng để truyền thông tin giám sát giữa Manager và Agent trong hệ thống giám sát mạng?",
    "options": [
      {
        "key": "a",
        "text": "IP"
      },
      {
        "key": "b",
        "text": "TCP"
      },
      {
        "key": "c",
        "text": "HTTP"
      },
      {
        "key": "d",
        "text": "ICMP"
      },
      {
        "key": "e",
        "text": "SNMP"
      }
    ],
    "correctKeys": [
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ghép cặp Tấn công ↔ Khiên chặn: MAC Flood↔Port Security, ARP Spoof↔DAI, DHCP giả↔DHCP Snooping, SYN Flood↔SYN cookies, SQLi/XSS↔WAF; IDS song song vs IPS nối tiếp. Mẹo liên quan: Thấy cụm \"Manager – Agent\" và \"giám sát mạng\" thì chọn ngay SNMP."
  },
  {
    "id": "BANK-206",
    "rawId": 206,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "multi",
    "topic": "6.2. Firewall, IDS, Giám sát mạng (SNMP) & Bảo mật Switch",
    "prompt": "Hệ thống giám sát mạng sẽ theo dõi những thông tin gì? (chọn 2)",
    "options": [
      {
        "key": "a",
        "text": "Lưu lượng mạng"
      },
      {
        "key": "b",
        "text": "Nguồn điện của thiết bị"
      },
      {
        "key": "c",
        "text": "Các hoạt động của user"
      },
      {
        "key": "d",
        "text": "Thông tin về thiết bị"
      }
    ],
    "correctKeys": [
      "a",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ghép cặp Tấn công ↔ Khiên chặn: MAC Flood↔Port Security, ARP Spoof↔DAI, DHCP giả↔DHCP Snooping, SYN Flood↔SYN cookies, SQLi/XSS↔WAF; IDS song song vs IPS nối tiếp. Mẹo liên quan: Giám sát mạng luôn gắn với 2 yếu tố cốt lõi: lưu lượng và thiết bị."
  },
  {
    "id": "BANK-207",
    "rawId": 207,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "6.2. Firewall, IDS, Giám sát mạng (SNMP) & Bảo mật Switch",
    "prompt": "Chức năng của firewall",
    "options": [
      {
        "key": "a",
        "text": "Ngăn được các tấn công bên ngoài mạng"
      },
      {
        "key": "b",
        "text": "Kiểm soát luồng dữ liệu vào ra của mạng"
      },
      {
        "key": "c",
        "text": "Ngăn được các tấn công bên trong mạng"
      },
      {
        "key": "d",
        "text": "Phát hiện được các tấn công bên ngoài mạng"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ghép cặp Tấn công ↔ Khiên chặn: MAC Flood↔Port Security, ARP Spoof↔DAI, DHCP giả↔DHCP Snooping, SYN Flood↔SYN cookies, SQLi/XSS↔WAF; IDS song song vs IPS nối tiếp. Mẹo liên quan: Firewall = kiểm soát luồng ra/vào; IDS = phát hiện xâm nhập."
  },
  {
    "id": "BANK-208",
    "rawId": 208,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "6.1. Nguyên lý an toàn (CIA, AAA), Phân loại tấn công & Quản trị bảo mật",
    "prompt": "Mục tiêu của đảm bảo an toàn cho một hệ thống CNTT được biết đến với mô hình có tên gọi là CIA gồm các tính chất",
    "options": [
      {
        "key": "a",
        "text": "Tính toàn vẹn, tính sẵn sàng, tính xác thực"
      },
      {
        "key": "b",
        "text": "Tính bí mật, tính xác thực, tính toàn vẹn"
      },
      {
        "key": "c",
        "text": "Tính bí mật, tính toàn vẹn, tính chống chối"
      },
      {
        "key": "d",
        "text": "Tính bí mật, tính toàn vẹn, tính sẵn sàng"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "CIA (Bảo mật – Toàn vẹn – Sẵn sàng), AAA (Ai – Làm gì – Đã làm gì), Virus (cần người bấm) vs Worm (tự lây), Backup 3-2-1. Mẹo liên quan: CIA = Bí mật (C) + Toàn vẹn (I) + Sẵn sàng (A)."
  },
  {
    "id": "BANK-209",
    "rawId": 209,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "6.2. Firewall, IDS, Giám sát mạng (SNMP) & Bảo mật Switch",
    "prompt": "Chức năng của hệ thống IDS đặt trước một mạng LAN",
    "options": [
      {
        "key": "a",
        "text": "Phát hiện được các tấn công bên ngoài mạng"
      },
      {
        "key": "b",
        "text": "Ngăn được các tấn công bên ngoài mạng"
      },
      {
        "key": "c",
        "text": "Ngăn được các tấn công bên trong mạng"
      },
      {
        "key": "d",
        "text": "Phát hiện được các tấn công bên trong mạng"
      },
      {
        "key": "e",
        "text": "Kiểm soát luồng dữ liệu vào ra của mạng"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ghép cặp Tấn công ↔ Khiên chặn: MAC Flood↔Port Security, ARP Spoof↔DAI, DHCP giả↔DHCP Snooping, SYN Flood↔SYN cookies, SQLi/XSS↔WAF; IDS song song vs IPS nối tiếp. Mẹo liên quan: IDS có chữ D (Detection) = Phát hiện; đặt trước LAN -> phát hiện tấn công bên ngoài."
  },
  {
    "id": "BANK-210",
    "rawId": 210,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "6.1. Nguyên lý an toàn (CIA, AAA), Phân loại tấn công & Quản trị bảo mật",
    "prompt": "Tấn công DOS (Denial of Service) thuộc loại tấn công nào ?",
    "options": [
      {
        "key": "a",
        "text": "Tấn công nội bộ (Local Attack)"
      },
      {
        "key": "b",
        "text": "Tấn công thụ động (Passive Attack)"
      },
      {
        "key": "c",
        "text": "Tấn công chủ động (Active Attack)"
      },
      {
        "key": "d",
        "text": "Tấn công mã hóa"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "CIA (Bảo mật – Toàn vẹn – Sẵn sàng), AAA (Ai – Làm gì – Đã làm gì), Virus (cần người bấm) vs Worm (tự lây), Backup 3-2-1. Mẹo liên quan: Làm gián đoạn hoặc sửa đổi hệ thống = Chủ động; chỉ nghe lén = Thụ động."
  },
  {
    "id": "BANK-211",
    "rawId": 211,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "6.1. Nguyên lý an toàn (CIA, AAA), Phân loại tấn công & Quản trị bảo mật",
    "prompt": "Hình thức tấn công thụ động chống lại nguyên tắc cốt lõi nào của an toàn thông tin?",
    "options": [
      {
        "key": "a",
        "text": "sẵn sàng"
      },
      {
        "key": "b",
        "text": "toàn vẹn"
      },
      {
        "key": "c",
        "text": "tính xác thực"
      },
      {
        "key": "d",
        "text": "bí mật"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "CIA (Bảo mật – Toàn vẹn – Sẵn sàng), AAA (Ai – Làm gì – Đã làm gì), Virus (cần người bấm) vs Worm (tự lây), Backup 3-2-1. Mẹo liên quan: Thụ động = nghe lén = lộ dữ liệu = vi phạm tính Bí mật."
  },
  {
    "id": "BANK-212",
    "rawId": 212,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "6.1. Nguyên lý an toàn (CIA, AAA), Phân loại tấn công & Quản trị bảo mật",
    "prompt": "Phương pháp mã hóa đảm bảo tiêu chuẩn gì của an toàn thông tin",
    "options": [
      {
        "key": "a",
        "text": "bí mật"
      },
      {
        "key": "b",
        "text": "tính xác thực"
      },
      {
        "key": "c",
        "text": "sẵn sàng"
      },
      {
        "key": "d",
        "text": "toàn vẹn"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "CIA (Bảo mật – Toàn vẹn – Sẵn sàng), AAA (Ai – Làm gì – Đã làm gì), Virus (cần người bấm) vs Worm (tự lây), Backup 3-2-1. Mẹo liên quan: Mã hóa (Encryption) gắn liền với Bí mật (Confidentiality)."
  },
  {
    "id": "BANK-213",
    "rawId": 213,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "6.1. Nguyên lý an toàn (CIA, AAA), Phân loại tấn công & Quản trị bảo mật",
    "prompt": "Trong bảo mật nhiều lớp, phương pháp nào dùng bảo mật lớp physical",
    "options": [
      {
        "key": "a",
        "text": "Mã hóa dữ liệu"
      },
      {
        "key": "b",
        "text": "Camera"
      },
      {
        "key": "c",
        "text": "Antivirus"
      },
      {
        "key": "d",
        "text": "Firewall"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "CIA (Bảo mật – Toàn vẹn – Sẵn sàng), AAA (Ai – Làm gì – Đã làm gì), Virus (cần người bấm) vs Worm (tự lây), Backup 3-2-1. Mẹo liên quan: Lớp Physical bảo vệ hạ tầng thực tế: cửa khóa, bảo vệ, camera."
  },
  {
    "id": "BANK-214",
    "rawId": 214,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "6.1. Nguyên lý an toàn (CIA, AAA), Phân loại tấn công & Quản trị bảo mật",
    "prompt": "Trong bảo mật nhiều lớp, phương pháp nào dùng bảo mật lớp Application",
    "options": [
      {
        "key": "a",
        "text": "Firewall"
      },
      {
        "key": "b",
        "text": "Antivirus"
      },
      {
        "key": "c",
        "text": "Camera"
      },
      {
        "key": "d",
        "text": "Mã hóa dữ liệu"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "CIA (Bảo mật – Toàn vẹn – Sẵn sàng), AAA (Ai – Làm gì – Đã làm gì), Virus (cần người bấm) vs Worm (tự lây), Backup 3-2-1."
  },
  {
    "id": "BANK-215",
    "rawId": 215,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "multi",
    "topic": "6.1. Nguyên lý an toàn (CIA, AAA), Phân loại tấn công & Quản trị bảo mật",
    "prompt": "Để đảm bảo cho một hệ thống CNTT được an toàn, các mục tiêu quan trọng của người quản trị bảo mật là?(Chọn 3)",
    "options": [
      {
        "key": "a",
        "text": "Làm giảm thời gian \"Time to recover\""
      },
      {
        "key": "b",
        "text": "Làm tăng thời gian \"Time to recover\""
      },
      {
        "key": "c",
        "text": "Làm tăng thời gian \"Time to detect\""
      },
      {
        "key": "d",
        "text": "Làm giảm thời gian \"Time to detect\""
      },
      {
        "key": "e",
        "text": "Làm tăng thời gian \"Time to compromise\""
      },
      {
        "key": "f",
        "text": "Làm giảm thời gian \"Time to compromise\""
      }
    ],
    "correctKeys": [
      "a",
      "d",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "CIA (Bảo mật – Toàn vẹn – Sẵn sàng), AAA (Ai – Làm gì – Đã làm gì), Virus (cần người bấm) vs Worm (tự lây), Backup 3-2-1. Mẹo liên quan: Khó phá (tăng Compromise), nhanh thấy (giảm Detect), nhanh sửa (giảm Recover)."
  },
  {
    "id": "BANK-216",
    "rawId": 216,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "multi",
    "topic": "6.1. Nguyên lý an toàn (CIA, AAA), Phân loại tấn công & Quản trị bảo mật",
    "prompt": "Để nâng cao việc phát triển các giải pháp an toàn cho một hệ thống CNTT, người ta tập trung đầu tư vào 3 vấn đề chính là?",
    "options": [
      {
        "key": "a",
        "text": "Đội ngũ chuyên gia bảo mật"
      },
      {
        "key": "b",
        "text": "Tăng chi phí đầu tư cho bảo mật"
      },
      {
        "key": "c",
        "text": "Con người"
      },
      {
        "key": "d",
        "text": "Đào tạo nâng cao nhận thức"
      },
      {
        "key": "e",
        "text": "Quy trình"
      },
      {
        "key": "f",
        "text": "Công nghệ"
      }
    ],
    "correctKeys": [
      "c",
      "e",
      "f"
    ],
    "images": [],
    "warningNote": null,
    "hint": "CIA (Bảo mật – Toàn vẹn – Sẵn sàng), AAA (Ai – Làm gì – Đã làm gì), Virus (cần người bấm) vs Worm (tự lây), Backup 3-2-1."
  },
  {
    "id": "BANK-217",
    "rawId": 217,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "6.1. Nguyên lý an toàn (CIA, AAA), Phân loại tấn công & Quản trị bảo mật",
    "prompt": "Người quản trị sử dụng các cấu hình mặc định, đặt password đơn giản đã gây ra lỗ hổng dạng gì",
    "options": [
      {
        "key": "a",
        "text": "về mặt quản trị hệ thống"
      },
      {
        "key": "b",
        "text": "về mặt chính sách"
      },
      {
        "key": "c",
        "text": "về mặt con người"
      },
      {
        "key": "d",
        "text": "về mặt kỹ thuật"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "CIA (Bảo mật – Toàn vẹn – Sẵn sàng), AAA (Ai – Làm gì – Đã làm gì), Virus (cần người bấm) vs Worm (tự lây), Backup 3-2-1. Mẹo liên quan: Đề nhấn mạnh \"người quản trị dùng cấu hình mặc định\" -> lỗ hổng quản trị hệ thống."
  },
  {
    "id": "BANK-218",
    "rawId": 218,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "6.1. Nguyên lý an toàn (CIA, AAA), Phân loại tấn công & Quản trị bảo mật",
    "prompt": "Tấn công nào sau đây là dạng tấn công bị động?",
    "options": [
      {
        "key": "a",
        "text": "Dos"
      },
      {
        "key": "b",
        "text": "mã hóa dữ liệu"
      },
      {
        "key": "c",
        "text": "bẻ mật khẩu"
      },
      {
        "key": "d",
        "text": "Scan port"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "CIA (Bảo mật – Toàn vẹn – Sẵn sàng), AAA (Ai – Làm gì – Đã làm gì), Virus (cần người bấm) vs Worm (tự lây), Backup 3-2-1."
  },
  {
    "id": "BANK-219",
    "rawId": 219,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "6.1. Nguyên lý an toàn (CIA, AAA), Phân loại tấn công & Quản trị bảo mật",
    "prompt": "Đặc điểm nào sau đây không phải mô tả tấn công Dos?",
    "options": [
      {
        "key": "a",
        "text": "Chiếm dụng băng thông mạng"
      },
      {
        "key": "b",
        "text": "Chiếm dụng tài nguyên Server"
      },
      {
        "key": "c",
        "text": "Người dùng hợp pháp không truy xuất được vào Server"
      },
      {
        "key": "d",
        "text": "Xóa dữ liệu trên Server"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "CIA (Bảo mật – Toàn vẹn – Sẵn sàng), AAA (Ai – Làm gì – Đã làm gì), Virus (cần người bấm) vs Worm (tự lây), Backup 3-2-1. Mẹo liên quan: DoS đánh vào tính Sẵn sàng (làm nghẽn/sập truy cập), không phải xóa dữ liệu."
  },
  {
    "id": "BANK-220",
    "rawId": 220,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "6.1. Nguyên lý an toàn (CIA, AAA), Phân loại tấn công & Quản trị bảo mật",
    "prompt": "Kiến trúc AAA gồm các yếu tố nào?",
    "options": [
      {
        "key": "a",
        "text": "Authentication, Authorization, Access control"
      },
      {
        "key": "b",
        "text": "Availability, Authorization, Accounting"
      },
      {
        "key": "c",
        "text": "Authentication, Authorization, Availability"
      },
      {
        "key": "d",
        "text": "Authentication, Authorization, Accounting"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "CIA (Bảo mật – Toàn vẹn – Sẵn sàng), AAA (Ai – Làm gì – Đã làm gì), Virus (cần người bấm) vs Worm (tự lây), Backup 3-2-1. Mẹo liên quan: AAA = Ai đó? (Authentication) – Được làm gì? (Authorization) – Đã làm gì? (Accounting)."
  },
  {
    "id": "BANK-221",
    "rawId": 221,
    "chapter": "6",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "6.1. Nguyên lý an toàn (CIA, AAA), Phân loại tấn công & Quản trị bảo mật",
    "prompt": "Tiêu chuẩn an toàn thông tin CIA là?",
    "options": [
      {
        "key": "a",
        "text": "Bí mật, toàn vẹn, sẵn sàng"
      },
      {
        "key": "b",
        "text": "Xác thực, toàn vẹn, sẵn sàng"
      },
      {
        "key": "c",
        "text": "Bí mật, sẵn sàng, xác thực"
      },
      {
        "key": "d",
        "text": "Bí mật, toàn vẹn, xác thực"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "CIA (Bảo mật – Toàn vẹn – Sẵn sàng), AAA (Ai – Làm gì – Đã làm gì), Virus (cần người bấm) vs Worm (tự lây), Backup 3-2-1. Mẹo liên quan: CIA = Bí mật (C) + Toàn vẹn (I) + Sẵn sàng (A)."
  },
  {
    "id": "BANK-222",
    "rawId": 222,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "PDUs at the Network layer of the OSI are called what?",
    "options": [
      {
        "key": "a",
        "text": "Transport"
      },
      {
        "key": "b",
        "text": "Segments"
      },
      {
        "key": "c",
        "text": "Packets"
      },
      {
        "key": "d",
        "text": "Frames"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP. Mẹo liên quan: Nhớ câu thần chú từ tầng 4 xuống tầng 1: **\"Some People Fear Birthdays\"** → **S**egment (L4) – **P**acket (L3) – **F**rame (L2) – **B**it (L1)."
  },
  {
    "id": "BANK-223",
    "rawId": 223,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "Which fields are contained within an IEEE Ethernet frame header? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "Source and destination MAC address"
      },
      {
        "key": "b",
        "text": "Source and destination network address"
      },
      {
        "key": "c",
        "text": "Source and destination MAC address and source and destination network address"
      },
      {
        "key": "d",
        "text": "FCS field"
      }
    ],
    "correctKeys": [
      "a",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm. Mẹo liên quan: Ethernet = Tầng 2 (Data Link) → chỉ biết **MAC address** (không biết IP/network address) và kiểm tra lỗi bằng **FCS**."
  },
  {
    "id": "BANK-224",
    "rawId": 224,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "What is the maximum data rate for 802.11b wireless LANs?",
    "options": [
      {
        "key": "a",
        "text": "10Mbps"
      },
      {
        "key": "b",
        "text": "2Mbps"
      },
      {
        "key": "c",
        "text": "54Mbps"
      },
      {
        "key": "d",
        "text": "11Mbps"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm. Mẹo liên quan: Nhớ bộ 3 Wi-Fi cổ điển: **802.11b = 11 Mbps** (nhìn chữ `b` nhớ số `11` ghép lại), **802.11a & 802.11g = 54 Mbps**."
  },
  {
    "id": "BANK-225",
    "rawId": 225,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Segmentation of a data stream happens at which layer of the OSI model?",
    "options": [
      {
        "key": "a",
        "text": "Network"
      },
      {
        "key": "b",
        "text": "Physical"
      },
      {
        "key": "c",
        "text": "Data Link"
      },
      {
        "key": "d",
        "text": "Transport"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP."
  },
  {
    "id": "BANK-226",
    "rawId": 226,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Which of the following describe router functions? (Choose four.)",
    "options": [
      {
        "key": "a",
        "text": "Internetwork communication"
      },
      {
        "key": "b",
        "text": "Packet switching"
      },
      {
        "key": "c",
        "text": "Packet filtering"
      },
      {
        "key": "d",
        "text": "Broadcast forwarding"
      },
      {
        "key": "e",
        "text": "Collision prevention"
      },
      {
        "key": "f",
        "text": "Broadcast domain enlargement"
      },
      {
        "key": "g",
        "text": "Path selection"
      }
    ],
    "correctKeys": [
      "a",
      "b",
      "c",
      "g"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain."
  },
  {
    "id": "BANK-227",
    "rawId": 227,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Which layer of the OSI provides translation of data?",
    "options": [
      {
        "key": "a",
        "text": "Data Link"
      },
      {
        "key": "b",
        "text": "Application"
      },
      {
        "key": "c",
        "text": "Presentation"
      },
      {
        "key": "d",
        "text": "Session"
      },
      {
        "key": "e",
        "text": "Transport"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP."
  },
  {
    "id": "BANK-228",
    "rawId": 228,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "When data is encapsulated, which is the correct order?",
    "options": [
      {
        "key": "a",
        "text": "Data, segment, frame, packet, bit"
      },
      {
        "key": "b",
        "text": "Segment, data, packet, frame, bit"
      },
      {
        "key": "c",
        "text": "Data, segment, packet, frame, bit"
      },
      {
        "key": "d",
        "text": "Data, frame, packet, segment, bit"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP. Mẹo liên quan: Đóng gói (đi xuống) nhớ chuỗi **D - S - P - F - B**: **D**ata → **S**egment → **P**acket → **F**rame → **B**it (\"**D**on't **S**ome **P**eople **F**ear **B**irthdays\")."
  },
  {
    "id": "BANK-229",
    "rawId": 229,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Why does the data communication industry use the layered OSI reference model? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "It supports the evolution of multiple competing standards, and thus provides business opportunities for equipment manufacturers."
      },
      {
        "key": "b",
        "text": "It divides the network communication process into smaller and simpler components, thus aiding component development, design, and troubleshooting."
      },
      {
        "key": "c",
        "text": "It provides a framework by which changes in functionality in one layer require changes in other layers."
      },
      {
        "key": "d",
        "text": "It enables equipment from different vendors to use the same electronic components, thus saving research and development funds."
      },
      {
        "key": "e",
        "text": "It encourages industry standardization by defining what functions occur at each layer of the model."
      }
    ],
    "correctKeys": [
      "b",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP."
  },
  {
    "id": "BANK-230",
    "rawId": 230,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "What are two purposes for segmentation with a bridge?",
    "options": [
      {
        "key": "a",
        "text": "Add more bandwidth for users."
      },
      {
        "key": "b",
        "text": "Reduce collisions within a broadcast domain."
      },
      {
        "key": "c",
        "text": "Allow more broadcasts for users."
      },
      {
        "key": "d",
        "text": "Increase the number of collision domains."
      },
      {
        "key": "e",
        "text": "Add more broadcast domains."
      },
      {
        "key": "f",
        "text": "Create more collision domains."
      }
    ],
    "correctKeys": [
      "a",
      "f"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain."
  },
  {
    "id": "BANK-231",
    "rawId": 231,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Which of the following are unique characteristics of half-duplex Ethernet when compared to full-duplex Ethernet?",
    "options": [
      {
        "key": "a",
        "text": "Half-duplex Ethernet operates in a shared collision domain."
      },
      {
        "key": "b",
        "text": "Half-duplex Ethernet has higher effective throughput."
      },
      {
        "key": "c",
        "text": "Half-duplex Ethernet operates in a private collision domain."
      },
      {
        "key": "d",
        "text": "Half-duplex Ethernet has lower effective throughput."
      },
      {
        "key": "e",
        "text": "Half-duplex Ethernet operates in a private broadcast domain."
      }
    ],
    "correctKeys": [
      "a",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: Half-duplex = bộ đàm (1 chiều tại 1 thời điểm) → **Shared collision domain** + **Lower throughput**."
  },
  {
    "id": "BANK-232",
    "rawId": 232,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "You want to implement a network medium that is not susceptible to EMI. Which type of cabling should you use?",
    "options": [
      {
        "key": "a",
        "text": "Fiber optic cable"
      },
      {
        "key": "b",
        "text": "Category 5 UTP cable"
      },
      {
        "key": "c",
        "text": "Thinnet coax"
      },
      {
        "key": "d",
        "text": "Thicknet coax"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay."
  },
  {
    "id": "BANK-233",
    "rawId": 233,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Acknowledgements, sequencing, and flow control are characteristic of which OSI layer?",
    "options": [
      {
        "key": "a",
        "text": "Layer 4"
      },
      {
        "key": "b",
        "text": "Layer 2"
      },
      {
        "key": "c",
        "text": "Layer 7"
      },
      {
        "key": "d",
        "text": "Layer 3"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP. Mẹo liên quan: Bộ 3 từ khóa của **Layer 4 (Transport / TCP)**: **ACK** (báo nhận) + **Sequencing** (đánh số thứ tự) + **Flow control** (điều khiển luồng)."
  },
  {
    "id": "BANK-234",
    "rawId": 234,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Which of the following are types of flow control?",
    "options": [
      {
        "key": "a",
        "text": "Buffering"
      },
      {
        "key": "b",
        "text": "Congestion avoidance"
      },
      {
        "key": "c",
        "text": "Windowing"
      },
      {
        "key": "d",
        "text": "Cut-through"
      },
      {
        "key": "e",
        "text": "VLANs"
      }
    ],
    "correctKeys": [
      "a",
      "b",
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: 3 cơ chế Flow Control kinh điển (CCNA): **B - C - W** → **B**uffering, **C**ongestion avoidance, **W**indowing."
  },
  {
    "id": "BANK-235",
    "rawId": 235,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Which of the following types of connections can use full duplex? (Choose three.)",
    "options": [
      {
        "key": "a",
        "text": "Host to host"
      },
      {
        "key": "b",
        "text": "Switch to hub"
      },
      {
        "key": "c",
        "text": "Hub to hub"
      },
      {
        "key": "d",
        "text": "Switch to switch"
      },
      {
        "key": "e",
        "text": "Switch to host"
      }
    ],
    "correctKeys": [
      "a",
      "d",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: Quy tắc bất bại về Full-duplex: **Thấy chữ HUB ở đâu → GẠCH BỎ NGAY!** Chỉ các cặp nối giữa Switch và Host (Switch–Switch, Switch–Host, Host–Host) mới chạy được Full-duplex."
  },
  {
    "id": "BANK-236",
    "rawId": 236,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "Which of the following describes a MAC address? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "It is a unique address in a broadcast domain."
      },
      {
        "key": "b",
        "text": "It is provided by the manufacturer of the NIC."
      },
      {
        "key": "c",
        "text": "Is is a logical address."
      },
      {
        "key": "d",
        "text": "It is a globally unique IP address."
      },
      {
        "key": "e",
        "text": "It is used as part of the IPX/SPX configuration."
      }
    ],
    "correctKeys": [
      "b",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm. Mẹo liên quan: Nhớ câu CCNA kinh điển về MAC: **Nhà sản xuất NIC cấp (Burned-In)** + dùng làm phần Node trong **IPX/SPX** (không phải logical address, không phải IP address)."
  },
  {
    "id": "BANK-237",
    "rawId": 237,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Which of the following are considered some reasons for LAN congestion? (Choose six.)",
    "options": [
      {
        "key": "a",
        "text": "Bill Gates"
      },
      {
        "key": "b",
        "text": "Too many users in a broadcast domain"
      },
      {
        "key": "c",
        "text": "The addition of hubs to the network"
      },
      {
        "key": "d",
        "text": "Low bandwidth"
      },
      {
        "key": "e",
        "text": "Broadcast storms"
      },
      {
        "key": "f",
        "text": "Multicasting"
      },
      {
        "key": "g",
        "text": "Large amount of ARP or IPX traffic"
      },
      {
        "key": "h",
        "text": "Routers"
      }
    ],
    "correctKeys": [
      "b",
      "c",
      "d",
      "e",
      "f",
      "g"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: Câu chọn 6/8 cực dễ ăn điểm bằng phương pháp loại trừ: **Gạch ngay 2 đáp án \"Bill Gates\" và \"Routers\"**, chọn sạch 6 phương án còn lại!"
  },
  {
    "id": "BANK-238",
    "rawId": 238,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Which of the following are reasons for breaking up a network into two segments with a router? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "To create one large broadcast domain"
      },
      {
        "key": "b",
        "text": "To stop one segment’s broadcasts from being sent to the second segment"
      },
      {
        "key": "c",
        "text": "To create fewer broadcast domains"
      },
      {
        "key": "d",
        "text": "To create more broadcast domains"
      }
    ],
    "correctKeys": [
      "b",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: Router = **Chặn Broadcast** giữa các phân đoạn + **Tạo thêm nhiều Broadcast Domains** (chia nhỏ từng miền để giảm tải)."
  },
  {
    "id": "BANK-239",
    "rawId": 239,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "How does a host on an Ethernet LAN know when to transmit after a collision has occurred?",
    "options": [
      {
        "key": "a",
        "text": "The jam signal indicates that the collision has been cleared."
      },
      {
        "key": "b",
        "text": "An electric pulse indicates that the collision has cleared."
      },
      {
        "key": "c",
        "text": "The destination host sends a request to the source for retransmission."
      },
      {
        "key": "d",
        "text": "The hosts will attempt to resume transmission after a time delay has expired."
      },
      {
        "key": "e",
        "text": "The router on the segment will signal that the collision has cleared."
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm. Mẹo liên quan: CSMA/CD sau va chạm: **Jam signal** (báo lỗi) → **Random Backoff Timer** (chờ hết **time delay**) → Lắng nghe lại rồi truyền lại."
  },
  {
    "id": "BANK-240",
    "rawId": 240,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "You want to use full-duplex Ethernet instead of half duplex. Which two of the following will be benefits on your network?",
    "options": [
      {
        "key": "a",
        "text": "You will have more collision domains."
      },
      {
        "key": "b",
        "text": "It will be less expensive."
      },
      {
        "key": "c",
        "text": "You’ll have no collisions on each segment."
      },
      {
        "key": "d",
        "text": "It should be faster."
      }
    ],
    "correctKeys": [
      "c",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: Full-duplex = Đường 2 chiều tách làn → **Không va chạm (No collisions)** + **Nhanh hơn (Faster)**."
  },
  {
    "id": "BANK-241",
    "rawId": 241,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.4. Ethernet, MAC, CSMA/CD, Token Bus/FDDI & Wi-Fi (802.11)",
    "prompt": "You have the following MAC address: C9-3F-32-B4-DC-19. What is the OUI portion in binary?",
    "options": [
      {
        "key": "a",
        "text": "11000110-11000000-00011111"
      },
      {
        "key": "b",
        "text": "11001001-00111111-00110010"
      },
      {
        "key": "c",
        "text": "11001100-01111000-00011000"
      },
      {
        "key": "d",
        "text": "11001001-00111111-00110010"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ethernet 802.3 dùng MAC 48 bit và CSMA/CD (half-duplex); Wi-Fi 802.11 dùng CSMA/CA (né va chạm); Switch Full-duplex không va chạm."
  },
  {
    "id": "BANK-242",
    "rawId": 242,
    "chapter": "4",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "4.1. Port & Giao thức tầng Transport của các dịch vụ",
    "prompt": "A client packet is received by a server. The packet has a destination port number of 143. What service is the client requesting?",
    "options": [
      {
        "key": "a",
        "text": "FTP"
      },
      {
        "key": "b",
        "text": "IMAP"
      },
      {
        "key": "c",
        "text": "SMTP"
      },
      {
        "key": "d",
        "text": "UDP"
      },
      {
        "key": "e",
        "text": "ICMP"
      },
      {
        "key": "f",
        "text": "TCP"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DHCP dùng UDP 67 (Server) / 68 (Client); DORA có bước 1 & 3 là Broadcast; T1=50% Unicast, T2=87,5% Broadcast; khác LAN dùng ip helper-address. Mẹo liên quan: Nhớ bộ 3 cổng Email: **25** (SMTP gửi) – **110** (POP3 tải về) – **143** (IMAP đồng bộ)."
  },
  {
    "id": "BANK-243",
    "rawId": 243,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "What are two fields shared by TCP and UDP? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "length"
      },
      {
        "key": "b",
        "text": "window size"
      },
      {
        "key": "c",
        "text": "source port and destination port"
      },
      {
        "key": "d",
        "text": "checksum"
      },
      {
        "key": "e",
        "text": "flags"
      }
    ],
    "correctKeys": [
      "c",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)!"
  },
  {
    "id": "BANK-244",
    "rawId": 244,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Which value, that is contained in an IPv4 header field, is decremented by each router that receives a packet?",
    "options": [
      {
        "key": "a",
        "text": "Services"
      },
      {
        "key": "b",
        "text": "Fragment Offset"
      },
      {
        "key": "c",
        "text": "Time-To-Live"
      },
      {
        "key": "d",
        "text": "Header length"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)!"
  },
  {
    "id": "BANK-245",
    "rawId": 245,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Which two traffic types use the UDP? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "voice"
      },
      {
        "key": "b",
        "text": "web"
      },
      {
        "key": "c",
        "text": "file"
      },
      {
        "key": "d",
        "text": "video"
      }
    ],
    "correctKeys": [
      "a",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Nhớ quy tắc phân loại nhanh: **Thời gian thực (Voice, Video, Live stream, Game online)** → **UDP** (nhanh, chấp nhận rớt nhẹ). **Chính xác tuyệt đối (Web, Email, File)** → **TCP**."
  },
  {
    "id": "BANK-246",
    "rawId": 246,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Which two traffic types use the TCP? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "voice"
      },
      {
        "key": "b",
        "text": "video"
      },
      {
        "key": "c",
        "text": "e-mail"
      },
      {
        "key": "d",
        "text": "live stream"
      },
      {
        "key": "e",
        "text": "web"
      }
    ],
    "correctKeys": [
      "c",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Câu này là cặp song sinh ngược lại với Câu 245: **Email + Web** = cần chính xác tuyệt đối → **TCP**."
  },
  {
    "id": "BANK-247",
    "rawId": 247,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Which protocol provides a connection-oriented data transmission service between applications?",
    "options": [
      {
        "key": "a",
        "text": "IP"
      },
      {
        "key": "b",
        "text": "TCP"
      },
      {
        "key": "c",
        "text": "SMTP"
      },
      {
        "key": "d",
        "text": "ICMP"
      },
      {
        "key": "e",
        "text": "UDP"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Thấy cụm từ **\"connection-oriented\"** (hướng kết nối) ở tầng Transport → chọn ngay **TCP**."
  },
  {
    "id": "BANK-248",
    "rawId": 248,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "In order to terminate connectivity between two network devices, which flag in the TCP header is used in response to a received FIN flag?",
    "options": [
      {
        "key": "a",
        "text": "END"
      },
      {
        "key": "b",
        "text": "SYN"
      },
      {
        "key": "c",
        "text": "ACK"
      },
      {
        "key": "d",
        "text": "RST"
      },
      {
        "key": "e",
        "text": "URG"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Đóng kết nối TCP (4 bước): **FIN → ACK** và **FIN → ACK**. Hễ nhận FIN thì đáp lại bằng **ACK**!"
  },
  {
    "id": "BANK-249",
    "rawId": 249,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "To reassemble and reorder received segments, what information is used by TCP ?",
    "options": [
      {
        "key": "a",
        "text": "fragment numbers"
      },
      {
        "key": "b",
        "text": "sequence numbers"
      },
      {
        "key": "c",
        "text": "acknowledgment numbers"
      },
      {
        "key": "d",
        "text": "port numbers"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)!"
  },
  {
    "id": "BANK-250",
    "rawId": 250,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "2.1. Chuyển đổi hệ cơ số (Nhị phân – Thập phân – Hex)",
    "prompt": "What is the decimal and hexadecimal equivalent of the binary number 10011101? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "0x9D"
      },
      {
        "key": "b",
        "text": "0xD9"
      },
      {
        "key": "c",
        "text": "157"
      },
      {
        "key": "d",
        "text": "185"
      },
      {
        "key": "e",
        "text": "159"
      }
    ],
    "correctKeys": [
      "a",
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhìn Octet 1 so với 4 mốc 126 (A) – 191 (B) – 223 (C) – 239 (D) – 255 (E); nhớ loại 0 & 127 (Loopback) và 3 dải Private (10/8, 172.16–31, 192.168/16). Mẹo liên quan: Tách 4-bit để đổi Hex trước (1001=9, 1101=13=D → 0x9D), rồi tính thập phân cực nhanh bằng 9×16 + 13 = 144 + 13 = 157!"
  },
  {
    "id": "BANK-251",
    "rawId": 251,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "Which of the following allows a router to respond to an ARP request that is intended for a remote host?",
    "options": [
      {
        "key": "a",
        "text": "Inverse ARP (IARP)"
      },
      {
        "key": "b",
        "text": "Reverse ARP (RARP)"
      },
      {
        "key": "c",
        "text": "Address Resolution Protocol (ARP)"
      },
      {
        "key": "d",
        "text": "Proxy ARP"
      },
      {
        "key": "e",
        "text": "Gateway DP"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: **Proxy** nghĩa là \"người đại diện/ủy quyền\" → Router đứng ra **trả lời ARP thay cho remote host** = **Proxy ARP**."
  },
  {
    "id": "BANK-252",
    "rawId": 252,
    "chapter": "4",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "4.2. DHCP",
    "prompt": "You want to implement a mechanism that automates the IP configuration, including IP address, subnet mask, default gateway, and DNS\ninformation. Which protocol will you use to accomplish this?",
    "options": [
      {
        "key": "a",
        "text": "SMTP"
      },
      {
        "key": "b",
        "text": "ARP"
      },
      {
        "key": "c",
        "text": "DHCP"
      },
      {
        "key": "d",
        "text": "SNMP"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DNS dùng UDP 53 (truy vấn thường) & TCP 53 (Zone Transfer); Đệ quy (Client↔Resolver) vs Lặp; A(v4), AAAA(v6), PTR(ngược), CNAME(bí danh), MX(mail, số nhỏ trước). Mẹo liên quan: Thấy cụm từ \"automates the IP configuration (IP, subnet mask, gateway, DNS)\" → chọn ngay **DHCP**."
  },
  {
    "id": "BANK-253",
    "rawId": 253,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "What protocol is used to find the hardware address of a local device?",
    "options": [
      {
        "key": "a",
        "text": "RARP"
      },
      {
        "key": "b",
        "text": "BootP"
      },
      {
        "key": "c",
        "text": "ARP"
      },
      {
        "key": "d",
        "text": "ICMP"
      },
      {
        "key": "e",
        "text": "IP"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Biết IP tìm MAC → **ARP** (xuôi). Biết MAC tìm IP → **RARP** (Reverse = ngược)."
  },
  {
    "id": "BANK-254",
    "rawId": 254,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Which of the following are layers in the TCP/IP model? (Choose three.)",
    "options": [
      {
        "key": "a",
        "text": "Application"
      },
      {
        "key": "b",
        "text": "Session"
      },
      {
        "key": "c",
        "text": "Internet"
      },
      {
        "key": "d",
        "text": "Physical"
      },
      {
        "key": "e",
        "text": "Data Link"
      },
      {
        "key": "f",
        "text": "Transport"
      }
    ],
    "correctKeys": [
      "a",
      "c",
      "f"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP."
  },
  {
    "id": "BANK-255",
    "rawId": 255,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "PC1 needs to send a packet to PC2 so it sends an ARP request. In this scenario, what will happen next?",
    "options": [
      {
        "key": "a",
        "text": "RT1 will send an ARP reply with its Fa0/0 MAC address"
      },
      {
        "key": "b",
        "text": "RT1 will send an ARP reply with PC2 MAC address"
      },
      {
        "key": "c",
        "text": "SW1 will send an ARP reply with its Fa0/1 MAC address"
      },
      {
        "key": "d",
        "text": "PC2 will send an ARP reply with its MAC address"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_465.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Cùng mạng (PC1 → PC2 chung SW1) → **Chính máy đích (PC2) tự trả lời ARP Reply kèm MAC của nó**! (Khác hẳn Câu 271 khi gửi khác mạng thì Router mới trả lời)."
  },
  {
    "id": "BANK-256",
    "rawId": 256,
    "chapter": "4",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "4.2. DHCP",
    "prompt": "Which of the following describe the DHCP Discover message? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "It uses TCP as the Transport layer protocol."
      },
      {
        "key": "b",
        "text": "It uses FF-FF-FF-FF-FF-FF as a layer 2 broadcast."
      },
      {
        "key": "c",
        "text": "It uses UDP as the Transport layer protocol."
      },
      {
        "key": "d",
        "text": "It does not use a layer 2 destination address."
      }
    ],
    "correctKeys": [
      "b",
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DNS dùng UDP 53 (truy vấn thường) & TCP 53 (Zone Transfer); Đệ quy (Client↔Resolver) vs Lặp; A(v4), AAAA(v6), PTR(ngược), CNAME(bí danh), MX(mail, số nhỏ trước). Mẹo liên quan: DHCP Discover (chọn 2): **UDP** (không dùng TCP) + **Layer 2 Broadcast `FF-FF-FF-FF-FF-FF`**."
  },
  {
    "id": "BANK-257",
    "rawId": 257,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.2. Phân lớp IPv4, IP Private/Public & NAT",
    "prompt": "What does the “Inside Global” address represent in the configuration of NAT?",
    "options": [
      {
        "key": "a",
        "text": "The MAC address of the router used by inside hosts to connect to the Internet"
      },
      {
        "key": "b",
        "text": "The summarized address for all of the internal subnetted addresses"
      },
      {
        "key": "c",
        "text": "A registered address that represents an inside host to an outside network"
      },
      {
        "key": "d",
        "text": "A globally unique, private IP address assigned to a host on the inside network"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Dùng công thức Bước nhảy = 2ʰ (hoặc 256 − Mask), Network = IP AND Mask (Casio BASE-N), Broadcast = Net + Bước nhảy − 1, Host dùng được = 2ʰ − 2. Mẹo liên quan: Mẹo ghép chữ NAT: Inside = máy nhà mình; Global = ra ngoài Internet (Public/registered) → Inside Global = IP Public đại diện cho máy nhà mình ra ngoài."
  },
  {
    "id": "BANK-258",
    "rawId": 258,
    "chapter": "4",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "4.1. Port & Giao thức tầng Transport của các dịch vụ",
    "prompt": "Which of the following protocols uses TCP port 443?",
    "options": [
      {
        "key": "a",
        "text": "SMTP"
      },
      {
        "key": "b",
        "text": "TFTP"
      },
      {
        "key": "c",
        "text": "HTTPS"
      },
      {
        "key": "d",
        "text": "HTML"
      },
      {
        "key": "e",
        "text": "Telnet"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": "Key Moodle: `TFTP` *(Đúng kỹ thuật chắc chắn là **HTTPS**, xem Câu 12, 163, 370)*.",
    "hint": "DHCP dùng UDP 67 (Server) / 68 (Client); DORA có bước 1 & 3 là Broadcast; T1=50% Unicast, T2=87,5% Broadcast; khác LAN dùng ip helper-address. Mẹo liên quan: TCP/443 là thương hiệu độc quyền của **HTTPS**; TFTP là UDP/69 (đừng bao giờ tin key lỗi của Moodle ở câu 258)."
  },
  {
    "id": "BANK-259",
    "rawId": 259,
    "chapter": "4",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "4.1. Port & Giao thức tầng Transport của các dịch vụ",
    "prompt": "Which of the following services use TCP? (Choose three.)",
    "options": [
      {
        "key": "a",
        "text": "FTP"
      },
      {
        "key": "b",
        "text": "TFTP"
      },
      {
        "key": "c",
        "text": "DHCP"
      },
      {
        "key": "d",
        "text": "HTTP"
      },
      {
        "key": "e",
        "text": "SMTP"
      },
      {
        "key": "f",
        "text": "SNMP"
      }
    ],
    "correctKeys": [
      "a",
      "d",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DHCP dùng UDP 67 (Server) / 68 (Client); DORA có bước 1 & 3 là Broadcast; T1=50% Unicast, T2=87,5% Broadcast; khác LAN dùng ip helper-address. Mẹo liên quan: Bộ 3 **TCP** kinh điển: **FTP, HTTP, SMTP**; Bộ 3 **UDP** kinh điển (Câu 260): **DHCP, SNMP, TFTP**."
  },
  {
    "id": "BANK-260",
    "rawId": 260,
    "chapter": "4",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "4.1. Port & Giao thức tầng Transport của các dịch vụ",
    "prompt": "Which of the following services use UDP? (Choose three.)",
    "options": [
      {
        "key": "a",
        "text": "DHCP"
      },
      {
        "key": "b",
        "text": "SNMP"
      },
      {
        "key": "c",
        "text": "TFTP"
      },
      {
        "key": "d",
        "text": "FTP"
      },
      {
        "key": "e",
        "text": "SMTP"
      },
      {
        "key": "f",
        "text": "HTTP"
      }
    ],
    "correctKeys": [
      "a",
      "b",
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DHCP dùng UDP 67 (Server) / 68 (Client); DORA có bước 1 & 3 là Broadcast; T1=50% Unicast, T2=87,5% Broadcast; khác LAN dùng ip helper-address. Mẹo liên quan: Mẹo nhớ nhóm **UDP**: **D-S-T** = **D**HCP (67/68), **S**NMP (161/162), **T**FTP (69) (+ thêm DNS truy vấn 53, NTP 123)."
  },
  {
    "id": "BANK-261",
    "rawId": 261,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "Which of the following are TCP/IP protocols used at the Application layer of the OSI model? (Choose three.)",
    "options": [
      {
        "key": "a",
        "text": "TCP"
      },
      {
        "key": "b",
        "text": "TFTP"
      },
      {
        "key": "c",
        "text": "Telnet"
      },
      {
        "key": "d",
        "text": "IP"
      },
      {
        "key": "e",
        "text": "FTP"
      }
    ],
    "correctKeys": [
      "b",
      "c",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP. Mẹo liên quan: Loại trừ siêu nhanh: ai cũng biết **TCP = Transport (L4)** và **IP = Network (L3)** → gạch `a` và `d`, còn lại đúng 3 giao thức Application là **TFTP, Telnet, FTP**."
  },
  {
    "id": "BANK-262",
    "rawId": 262,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "2.1. Chuyển đổi hệ cơ số (Nhị phân – Thập phân – Hex)",
    "prompt": "You have the binary number 10110011. Which two of the following are equivalent to this?",
    "options": [
      {
        "key": "a",
        "text": "0xB3"
      },
      {
        "key": "b",
        "text": "0x3C"
      },
      {
        "key": "c",
        "text": "0xAC"
      },
      {
        "key": "d",
        "text": "179"
      },
      {
        "key": "e",
        "text": "184"
      },
      {
        "key": "f",
        "text": "128"
      }
    ],
    "correctKeys": [
      "a",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhìn Octet 1 so với 4 mốc 126 (A) – 191 (B) – 223 (C) – 239 (D) – 255 (E); nhớ loại 0 & 127 (Loopback) và 3 dải Private (10/8, 172.16–31, 192.168/16). Mẹo liên quan: Bit cuối là 1 → loại ngay số chẵn (184, 128). Đổi 4-bit: 1011=11=B, 0011=3 → 0xB3 và 11×16+3 = 179!"
  },
  {
    "id": "BANK-263",
    "rawId": 263,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "If you use either Telnet or FTP, which is the highest layer you are using to transmit data?",
    "options": [
      {
        "key": "a",
        "text": "Presentation"
      },
      {
        "key": "b",
        "text": "Transport"
      },
      {
        "key": "c",
        "text": "Session"
      },
      {
        "key": "d",
        "text": "Application"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP."
  },
  {
    "id": "BANK-264",
    "rawId": 264,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "The DoD model (also called the TCP/IP stack) has four layers. Which layer of the DoD model is equivalent to the Network layer of the OSI\nmodel?",
    "options": [
      {
        "key": "a",
        "text": "Internet"
      },
      {
        "key": "b",
        "text": "Network Access"
      },
      {
        "key": "c",
        "text": "Host-to-Host"
      },
      {
        "key": "d",
        "text": "Application"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP."
  },
  {
    "id": "BANK-265",
    "rawId": 265,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "2.1. Chuyển đổi hệ cơ số (Nhị phân – Thập phân – Hex)",
    "prompt": "You have the binary number 11000111. Which two of the following are equivalent to this?",
    "options": [
      {
        "key": "a",
        "text": "179"
      },
      {
        "key": "b",
        "text": "199"
      },
      {
        "key": "c",
        "text": "0xB7"
      },
      {
        "key": "d",
        "text": "0xC7"
      },
      {
        "key": "e",
        "text": "228"
      },
      {
        "key": "f",
        "text": "0x3C"
      }
    ],
    "correctKeys": [
      "b",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhìn Octet 1 so với 4 mốc 126 (A) – 191 (B) – 223 (C) – 239 (D) – 255 (E); nhớ loại 0 & 127 (Loopback) và 3 dải Private (10/8, 172.16–31, 192.168/16). Mẹo liên quan: 2 bit đầu là 11 → đã đạt 128+64 = 192! Cộng thêm đuôi 0111 (= 7) → 199 ngay lập tức; 1100 = 12 = C → 0xC7."
  },
  {
    "id": "BANK-266",
    "rawId": 266,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.1. Mô hình OSI, TCP/IP, PDU & Đóng gói dữ liệu",
    "prompt": "What layer in the TCP/IP stack is equivalent to the Transport layer of the OSI model?",
    "options": [
      {
        "key": "a",
        "text": "Application"
      },
      {
        "key": "b",
        "text": "Internet"
      },
      {
        "key": "c",
        "text": "Network Access"
      },
      {
        "key": "d",
        "text": "Host-to-Host"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Nhớ thứ tự đóng gói OSI từ trên xuống (Data → Segment → Packet → Frame → Bits) và ánh xạ 7 tầng OSI ↔ 4 tầng TCP/IP."
  },
  {
    "id": "BANK-267",
    "rawId": 267,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Your company uses Voice over IP (VoIP). The system sends UDP datagrams containing the voice data between communicating hosts. When\nareas of the network become busy, some of the datagrams arrive at their destination out of order. What happens when this occurs?",
    "options": [
      {
        "key": "a",
        "text": "UDP will drop the datagrams that arrive out of order."
      },
      {
        "key": "b",
        "text": "UDP will send an ICMP Information request message to the source host."
      },
      {
        "key": "c",
        "text": "UDP will use the sequence numbers in the datagram headers to reassemble the data into the order in which it was transmitted."
      },
      {
        "key": "d",
        "text": "UDP will pass the information in the datagrams up to the next OSI layer in the order in which they arrive."
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: UDP là giao thức \"ngây thơ, tối giản\": **không số thứ tự, không sắp xếp, nhận sao đẩy lên tầng trên y nguyên thứ tự đó** (in the order in which they arrive)."
  },
  {
    "id": "BANK-268",
    "rawId": 268,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.2. Phân lớp IPv4, IP Private/Public & NAT",
    "prompt": "What is the address range of a Class B network address in binary?",
    "options": [
      {
        "key": "a",
        "text": "10xxxxxx"
      },
      {
        "key": "b",
        "text": "01xxxxxx"
      },
      {
        "key": "c",
        "text": "0xxxxxxx"
      },
      {
        "key": "d",
        "text": "110xxxxx"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": "Key Moodle: `0xxxxxxx` *(Đúng kỹ thuật Class B là **`10xxxxxx`**; `0xxxxxxx` là Class A!)*.",
    "hint": "Dùng công thức Bước nhảy = 2ʰ (hoặc 256 − Mask), Network = IP AND Mask (Casio BASE-N), Broadcast = Net + Bước nhảy − 1, Host dùng được = 2ʰ − 2. Mẹo liên quan: Quy tắc 'thêm bit 1 trước bit 0': Class A = 0, Class B = 10, Class C = 110, Class D = 1110, Class E = 1111."
  },
  {
    "id": "BANK-269",
    "rawId": 269,
    "chapter": "4",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "4.1. Port & Giao thức tầng Transport của các dịch vụ",
    "prompt": "Which of the following protocols use both TCP and UDP?",
    "options": [
      {
        "key": "a",
        "text": "FTP"
      },
      {
        "key": "b",
        "text": "DNS"
      },
      {
        "key": "c",
        "text": "Telnet"
      },
      {
        "key": "d",
        "text": "SMTP"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DHCP dùng UDP 67 (Server) / 68 (Client); DORA có bước 1 & 3 là Broadcast; T1=50% Unicast, T2=87,5% Broadcast; khác LAN dùng ip helper-address. Mẹo liên quan: Hỏi \"protocol use **both TCP and UDP**\" → chốt ngay **DNS** (UDP/53 cho query, TCP/53 cho zone transfer)."
  },
  {
    "id": "BANK-270",
    "rawId": 270,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "What subnet mask is needed if an IPv4 network has 40 devices that need IP addresses and address space is not to be wasted?",
    "options": [
      {
        "key": "a",
        "text": "255.255.255.192"
      },
      {
        "key": "b",
        "text": "0xD9"
      },
      {
        "key": "c",
        "text": "255.255.255.0"
      },
      {
        "key": "d",
        "text": "255.255.255.128"
      },
      {
        "key": "e",
        "text": "255.255.255.240"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Nhớ bảng Host nhỏ: /30=2, /29=6, /28=14, /27=30, /26=62, /25=126. Cần 40 máy nằm giữa 30 và 62 → chốt ngay /26 (.192)!"
  },
  {
    "id": "BANK-271",
    "rawId": 271,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "PC1 needs to send a packet to PC3 so it sends an ARP request. In this scenario, what will happen next?",
    "options": [
      {
        "key": "a",
        "text": "PC3 will send an ARP reply with its MAC address"
      },
      {
        "key": "b",
        "text": "RT1 will send an ARP reply with its Fa0/0 MAC address"
      },
      {
        "key": "c",
        "text": "SW1 will send an ARP reply with its Fa0/1 MAC address"
      },
      {
        "key": "d",
        "text": "RT1 will send an ARP reply with PC3 MAC address"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [
      "img_487.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: So sánh cặp bài trùng **Q255 vs Q271**:\n- Cùng mạng (PC1 → PC2, Q255): **PC2** trả lời MAC của PC2.\n- Khác mạng (PC1 → PC3, Q271): **Router RT1** trả lời MAC cổng **`Fa0/0`** (Gateway phía PC1)."
  },
  {
    "id": "BANK-272",
    "rawId": 272,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "PC1 needs to send a packet to PC3. When router RT1 receives packet, it sends an ARP request. In this scenario, what will happen next?",
    "options": [
      {
        "key": "a",
        "text": "PC1 will send an ARP reply with ít MAC address"
      },
      {
        "key": "b",
        "text": "PC3 will send an ARP reply with Fa0/2 MAC address on SW2"
      },
      {
        "key": "c",
        "text": "PC3 will send an ARP reply with its MAC address to Router RT1"
      },
      {
        "key": "d",
        "text": "SW2 will send an ARP reply with its Fa0/1 MAC address"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [
      "img_491.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Chuỗi 3 câu ARP kinh điển: Q255 (PC1→PC2 cùng LAN → PC2 đáp) | Q271 (PC1→RT1 → RT1 đáp MAC Fa0/0) | Q272 (RT1→PC3 → **PC3 đáp MAC của nó về cho RT1**)."
  },
  {
    "id": "BANK-273",
    "rawId": 273,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "What is the subnetwork number of a host with an IP address of 172.16.210.0/22?",
    "options": [
      {
        "key": "a",
        "text": "172.16.252.0"
      },
      {
        "key": "b",
        "text": "172.16.42.0"
      },
      {
        "key": "c",
        "text": "172.16.208.0"
      },
      {
        "key": "d",
        "text": "172.16.254.0"
      },
      {
        "key": "e",
        "text": "172.16.107.0"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-274",
    "rawId": 274,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Which of the following IP addresses fall into the CIDR block of 115.64.4.0/22? (Choose three.)",
    "options": [
      {
        "key": "a",
        "text": "115.64.3.255"
      },
      {
        "key": "b",
        "text": "115.64.12.128"
      },
      {
        "key": "c",
        "text": "115.64.5.128"
      },
      {
        "key": "d",
        "text": "115.64.6.255"
      },
      {
        "key": "e",
        "text": "115.64.7.64"
      },
      {
        "key": "f",
        "text": "115.64.8.32"
      }
    ],
    "correctKeys": [
      "c",
      "d",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: /22 nhảy 4 ở Octet 3 → từ 4 cộng thêm 3 ra biên trên là 7. Chỉ cần nhặt mọi IP có Octet 3 là 4, 5, 6 hoặc 7!"
  },
  {
    "id": "BANK-275",
    "rawId": 275,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "What is the subnetwork address for a host with the IP address 200.10.5.68/28?",
    "options": [
      {
        "key": "a",
        "text": "200.10.5.64"
      },
      {
        "key": "b",
        "text": "200.10.5.0"
      },
      {
        "key": "c",
        "text": "200.10.5.32"
      },
      {
        "key": "d",
        "text": "200.10.5.56"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-276",
    "rawId": 276,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "The network address of 172.16.0.0/19 provides how many subnets and hosts?",
    "options": [
      {
        "key": "a",
        "text": "8 subnets, 30 hosts each"
      },
      {
        "key": "b",
        "text": "7 subnets, 2046 hosts each"
      },
      {
        "key": "c",
        "text": "7 subnets, 30 hosts each"
      },
      {
        "key": "d",
        "text": "8 subnets, 2046 hosts each"
      },
      {
        "key": "e",
        "text": "8 subnets, 8190 hosts each"
      },
      {
        "key": "f",
        "text": "7 subnets, 8190 hosts each"
      }
    ],
    "correctKeys": [
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Số subnet luôn là lũy thừa của 2 (2, 4, 8, 16...) — không bao giờ là số lẻ như 7! Loại ngay a, c, d, chỉ cần tính 2¹³ - 2 = 8190 → chọn e."
  },
  {
    "id": "BANK-277",
    "rawId": 277,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "You need 500 subnets, each with about 100 usable host addresses per subnet. What mask will you assign using a Class B network address?",
    "options": [
      {
        "key": "a",
        "text": "255.255.255.252"
      },
      {
        "key": "b",
        "text": "255.255.255.0"
      },
      {
        "key": "c",
        "text": "255.255.254.0"
      },
      {
        "key": "d",
        "text": "255.255.255.128"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-278",
    "rawId": 278,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Your router has a summary entry in the routing table of 192.168.144.0/20. Which of the following packet destination addresses will the router\nforward according to this summary address? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "192.168.1.144"
      },
      {
        "key": "b",
        "text": "192.168.143.145"
      },
      {
        "key": "c",
        "text": "192.168.160.11"
      },
      {
        "key": "d",
        "text": "192.168.151.254"
      },
      {
        "key": "e",
        "text": "192.168.138.41"
      },
      {
        "key": "f",
        "text": "192.168.159.2"
      }
    ],
    "correctKeys": [
      "d",
      "f"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: /20 nhảy 16 ở Octet 3 → 144 + 15 = 159. Chỉ cần soi Octet 3 nằm trong [144..159] → chọn ngay .151.254 và .159.2!"
  },
  {
    "id": "BANK-279",
    "rawId": 279,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "On a VLSM network, which mask should you use on point-to-point WAN links in order to reduce the waste of IP addresses?",
    "options": [
      {
        "key": "a",
        "text": "/30"
      },
      {
        "key": "b",
        "text": "/28"
      },
      {
        "key": "c",
        "text": "/27"
      },
      {
        "key": "d",
        "text": "/31"
      },
      {
        "key": "e",
        "text": "/29"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Cứ thấy 'point-to-point WAN link' + 'VLSM' + 'reduce waste' → chọn ngay /30 (255.255.255.252)!"
  },
  {
    "id": "BANK-280",
    "rawId": 280,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "What is the subnetwork number of a host with an IP address of 172.16.66.0/21?",
    "options": [
      {
        "key": "a",
        "text": "172.16.0.0"
      },
      {
        "key": "b",
        "text": "172.16.48.0"
      },
      {
        "key": "c",
        "text": "172.16.36.0"
      },
      {
        "key": "d",
        "text": "172.16.64.0"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-281",
    "rawId": 281,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "What mask would you assign to the network ID of 172.16.0.0 if you needed about 100 subnets with about 500 hosts each?",
    "options": [
      {
        "key": "a",
        "text": "255.255.254.0"
      },
      {
        "key": "b",
        "text": "255.255.0.0"
      },
      {
        "key": "c",
        "text": "255.255.252.0"
      },
      {
        "key": "d",
        "text": "255.255.255.0"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-282",
    "rawId": 282,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "You need to configure a server that is on the subnet 192.168.19.24/29. The router has the first available host address. Which of the following\nshould you assign to the server?",
    "options": [
      {
        "key": "a",
        "text": "192.168.19.33 255.255.255.240"
      },
      {
        "key": "b",
        "text": "192.168.19.34 255.255.255.240"
      },
      {
        "key": "c",
        "text": "192.168.19.31 255.255.255.248"
      },
      {
        "key": "d",
        "text": "192.168.19.0 255.255.255.0"
      },
      {
        "key": "e",
        "text": "192.168.19.26 255.255.255.248"
      }
    ],
    "correctKeys": [
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Thấy /29 → lọc ngay đáp án có mask .248 (chỉ còn c và e). Cộng nhanh 24 + 8 - 1 = 31 là Broadcast → loại c, chọn e trong 3 giây!"
  },
  {
    "id": "BANK-283",
    "rawId": 283,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Which of the following IP addresses fall into the CIDR block of 110.68.4.0/18? (Choose three.)",
    "options": [
      {
        "key": "a",
        "text": "110.67.6.255"
      },
      {
        "key": "b",
        "text": "110.66.3.254"
      },
      {
        "key": "c",
        "text": "110.65.5.128"
      },
      {
        "key": "d",
        "text": "110.68.7.64"
      },
      {
        "key": "e",
        "text": "110.68.8.32"
      },
      {
        "key": "f",
        "text": "110.64.12.128"
      }
    ],
    "correctKeys": [
      "a",
      "c",
      "d"
    ],
    "images": [],
    "warningNote": "Đề gốc CCNA là `/22`, đổi thành `/18` làm cả 6 đáp án đều thuộc `/18` — nhớ chọn 3 đáp án trên theo key)*.",
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Gặp câu 110.68.4.0/18 (bản lỗi của câu /22): bỏ qua /18, chỉ nhìn Octet 3 nằm trong 4..7 → chọn 3 đáp án có .5.128, .6.255 và .7.64!"
  },
  {
    "id": "BANK-284",
    "rawId": 284,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "You have the network shown in the following graphic. Which subnet mask do you need in order to design and implement this network in a\nclassful manner?",
    "options": [
      {
        "key": "a",
        "text": "255.255.255.224"
      },
      {
        "key": "b",
        "text": "255.255.255.240"
      },
      {
        "key": "c",
        "text": "255.255.255.192"
      },
      {
        "key": "d",
        "text": "255.255.255.248"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-285",
    "rawId": 285,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "You need a minimum of 300 subnets with a maximum of 50 hosts per subnet. Which of the following masks will support the business\nrequirements? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "255.255.252.0"
      },
      {
        "key": "b",
        "text": "255.255.255.0"
      },
      {
        "key": "c",
        "text": "255.25.255.224"
      },
      {
        "key": "d",
        "text": "255.255.255.192"
      },
      {
        "key": "e",
        "text": "255.255.248.0"
      },
      {
        "key": "f",
        "text": "255.255.255.128"
      }
    ],
    "correctKeys": [
      "d",
      "f"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Chặn 2 đầu nhanh: ≥300 subnet cần ≥9 bit mượn (≥/25); ≥50 host cần ≥6 bit host (≤/26) → kẹp giữa đúng 2 mask /25 (.128) và /26 (.192)!"
  },
  {
    "id": "BANK-286",
    "rawId": 286,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "If an Ethernet port on a router were assigned an IP address of 172.16.112.1/25, what would be the valid subnet address of this host?",
    "options": [
      {
        "key": "a",
        "text": "172.16.112.0"
      },
      {
        "key": "b",
        "text": "172.16.128.0"
      },
      {
        "key": "c",
        "text": "172.16.96.0"
      },
      {
        "key": "d",
        "text": "172.16.0.0"
      },
      {
        "key": "e",
        "text": "172.16.255.0"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Thấy /25 trở lên (/25–/30) → 3 octet đầu GIỮ NGUYÊN 100%! Ở đây chỉ có đáp án a giữ nguyên 172.16.112 → chọn trong 2 giây."
  },
  {
    "id": "BANK-287",
    "rawId": 287,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "You have a Class B network ID and need about 450 IP addresses per subnet. What is the best mask for this network?",
    "options": [
      {
        "key": "a",
        "text": "255.255.254.0"
      },
      {
        "key": "b",
        "text": "255.255.255.0"
      },
      {
        "key": "c",
        "text": "255.255.248.0"
      },
      {
        "key": "d",
        "text": "255.255.240.0"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-288",
    "rawId": 288,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "You have a network as shown in the following graphic. Why can’t the host talk to the remote network?",
    "options": [
      {
        "key": "a",
        "text": "The host has the wrong IP address for the subnet."
      },
      {
        "key": "b",
        "text": "The host has an invalid default gateway address."
      },
      {
        "key": "c",
        "text": "The router and the host have different subnet masks."
      },
      {
        "key": "d",
        "text": "The default gateway is on another subnet."
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Gặp câu mất hình 'Why can't the host talk to the remote network?' → nhớ ngay lỗi kinh điển 'invalid default gateway address' (chọn b)."
  },
  {
    "id": "BANK-289",
    "rawId": 289,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Which configuration command must be in effect to allow the use of 8 subnets if the Class C subnet mask is 255.255.255.224?",
    "options": [
      {
        "key": "a",
        "text": "Router(config)#ip all-nets"
      },
      {
        "key": "b",
        "text": "Router(config)#ip unnumbered"
      },
      {
        "key": "c",
        "text": "Router(config)#ip subnet-zero"
      },
      {
        "key": "d",
        "text": "Router(config)#ip classless"
      },
      {
        "key": "e",
        "text": "Router(config)#ip version 6"
      },
      {
        "key": "f",
        "text": "Router(config)#no ip classful"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Thấy 'allow the use of 8 subnets' (2^s thay vì 2^s - 2) → bật ngay lệnh `ip subnet-zero`!"
  },
  {
    "id": "BANK-290",
    "rawId": 290,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "You have a network with a subnet of 172.16.17.0/22. Which are valid host addresses?",
    "options": [
      {
        "key": "a",
        "text": "172.16.20.1 255.255.254.0"
      },
      {
        "key": "b",
        "text": "172.16.0.1 255.255.255.0"
      },
      {
        "key": "c",
        "text": "172.16.17.1 255.255.255.252"
      },
      {
        "key": "d",
        "text": "172.16.16.1 255.255.255.240"
      },
      {
        "key": "e",
        "text": "172.16.0.1 255.255.240.0"
      },
      {
        "key": "f",
        "text": "172.16.18.255 255.255.252.0"
      }
    ],
    "correctKeys": [
      "f"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Chiêu 2 giây: /22 có Subnet Mask duy nhất là 255.255.252.0! Quét 6 đáp án chỉ có duy nhất đáp án f có mask 255.255.252.0 → chọn ngay, đừng bị đuôi .255 đánh lừa!"
  },
  {
    "id": "BANK-291",
    "rawId": 291,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Your router has the following IP address on Ethernet0: 172.16.112.1/20. How many hosts can be accommodated on the Ethernet segment?",
    "options": [
      {
        "key": "a",
        "text": "2046"
      },
      {
        "key": "b",
        "text": "4096"
      },
      {
        "key": "c",
        "text": "1024"
      },
      {
        "key": "d",
        "text": "4094"
      },
      {
        "key": "e",
        "text": "8190"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Nhớ mốc 2¹⁰ = 1024 (/22) → nhân đôi ra 2¹¹ = 2048 (/21) → nhân đôi tiếp ra 2¹² = 4096 (/20). Trừ 2 ra ngay 4094!"
  },
  {
    "id": "BANK-292",
    "rawId": 292,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "You have a /27 subnet mask. Which of the following are valid hosts? (Choose three.)",
    "options": [
      {
        "key": "a",
        "text": "143.187.16.56"
      },
      {
        "key": "b",
        "text": "192.168.15.87"
      },
      {
        "key": "c",
        "text": "11.244.18.63"
      },
      {
        "key": "d",
        "text": "200.45.115.159"
      },
      {
        "key": "e",
        "text": "216.66.11.192"
      },
      {
        "key": "f",
        "text": "90.10.170.93"
      }
    ],
    "correctKeys": [
      "a",
      "b",
      "f"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Mẹo /27 (Block 32): Chia Octet 4 cho 32 → nếu dư 0 là Network ID (loại), dư 31 là Broadcast (loại), dư từ 1 đến 30 là Host hợp lệ!"
  },
  {
    "id": "BANK-293",
    "rawId": 293,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Which of the following is a layer 2 protocol used to maintain a loop-free network?",
    "options": [
      {
        "key": "a",
        "text": "STP"
      },
      {
        "key": "b",
        "text": "VTP"
      },
      {
        "key": "c",
        "text": "RIP"
      },
      {
        "key": "d",
        "text": "CDP"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW. Mẹo liên quan: STP = Switch Loop (Layer 2); Split Horizon / TTL = Routing Loop (Layer 3); VTP = Đồng bộ VLAN. Đọc kỹ chữ 'switching loop' để không chọn nhầm 'routing loop'!"
  },
  {
    "id": "BANK-294",
    "rawId": 294,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "You have 10 hosts plus a server connected to a switch. Each device is running 10Mbps half-duplex. What is the bandwidth available for each\ndevice when it communicates to the server?",
    "options": [
      {
        "key": "a",
        "text": "100Mbps"
      },
      {
        "key": "b",
        "text": "1Mpbs"
      },
      {
        "key": "c",
        "text": "10Mbps"
      },
      {
        "key": "d",
        "text": "2Mbps"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: Thấy kết nối vào **Switch** chạy `X Mbps` → băng thông dành riêng mỗi cổng luôn bằng đúng **`X Mbps`** (không bị chia cho số lượng host như Hub!)."
  },
  {
    "id": "BANK-295",
    "rawId": 295,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "What is the result of segmenting a network with a bridge (switch)? (Choose two options.)",
    "options": [
      {
        "key": "a",
        "text": "It decreases the number of collision domains."
      },
      {
        "key": "b",
        "text": "It decreases the number of broadcast domains."
      },
      {
        "key": "c",
        "text": "It makes smaller collision domains."
      },
      {
        "key": "d",
        "text": "It increases the number of broadcast domains."
      },
      {
        "key": "e",
        "text": "It makes larger collision domains."
      },
      {
        "key": "f",
        "text": "It increases the number of collision domains."
      }
    ],
    "correctKeys": [
      "c",
      "f"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain."
  },
  {
    "id": "BANK-296",
    "rawId": 296,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.3. Cáp mạng, Đồ hình mạng, Tốc độ, Delay & Dồn kênh (FDM/TDM)",
    "prompt": "What will occur if two Cisco LAN switches are connected with a single crossover cable?",
    "options": [
      {
        "key": "a",
        "text": "The switch port link lights will flash amber, indicating an error."
      },
      {
        "key": "b",
        "text": "The switch port link lights will be green, indicating normal operation."
      },
      {
        "key": "c",
        "text": "The switch port link lights will be off on both switches, indicating that the ports are not connected."
      },
      {
        "key": "d",
        "text": "The switch port link light will be off on one switch, indicating that STP has disabled the port."
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Kiểm tra loại cáp (đồng UTP/STP giới hạn 100 m, quang miễn nhiễm EMI), chuẩn bấm thẳng/chéo/Rollover, FDM (Analog) vs TDM (Digital) và 4 dạng delay. Mẹo liên quan: Switch ↔ Switch (cùng loại) + **1 cáp chéo (single crossover)** = Chuẩn không cần chỉnh, không có loop → **Đèn xanh (green), hoạt động bình thường**!"
  },
  {
    "id": "BANK-297",
    "rawId": 297,
    "chapter": "6",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "6.2. Firewall, IDS, Giám sát mạng (SNMP) & Bảo mật Switch",
    "prompt": "You want to ensure that only the server can connect to port fa0/1 on your Catalyst switch. What can you do to ensure that only the MAC\naddress of the server is allowed by switch port fa0/1? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "Configure an access list on the server to deny server traffic on all ports by port fa0/1."
      },
      {
        "key": "b",
        "text": "Bind the IP address of the server to its MAC address on the switch to prevent other hosts from spoofing the server IP address."
      },
      {
        "key": "c",
        "text": "Configure the MAC address of the server as a static entry associated with port fa0/1."
      },
      {
        "key": "d",
        "text": "Configure port security on fa0/1 to reject traffic with a source MAC address other than that of the server."
      },
      {
        "key": "e",
        "text": "Employ a proprietary connector type on fa0/1 that is incompatible with other host connectors."
      },
      {
        "key": "f",
        "text": "Configure port fa0/1 to accept connections only from the static IP address of the server."
      }
    ],
    "correctKeys": [
      "c",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Ghép cặp Tấn công ↔ Khiên chặn: MAC Flood↔Port Security, ARP Spoof↔DAI, DHCP giả↔DHCP Snooping, SYN Flood↔SYN cookies, SQLi/XSS↔WAF; IDS song song vs IPS nối tiếp. Mẹo liên quan: Giới hạn đúng 1 thiết bị theo MAC trên cổng Switch = Static MAC + Port Security."
  },
  {
    "id": "BANK-298",
    "rawId": 298,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Which statement describes a spanning-tree network that has converged?",
    "options": [
      {
        "key": "a",
        "text": "All switch and bridge ports are assigned as either root or designated ports."
      },
      {
        "key": "b",
        "text": "All switch and bridge ports are in either the forwarding or blocking state."
      },
      {
        "key": "c",
        "text": "All switch and bridge ports are either blocking or looping."
      },
      {
        "key": "d",
        "text": "All switch and bridge ports are in the forwarding state."
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW. Mẹo liên quan: STP đã hội tụ (converged) = hết trạng thái tạm (Listening/Learning) → chỉ còn 2 trạng thái cuối cùng là **Forwarding** hoặc **Blocking**."
  },
  {
    "id": "BANK-299",
    "rawId": 299,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.1. Cơ chế hoạt động của Switch (L2)",
    "prompt": "Your network design emphasizes efficient, error-free transport instead of fast transport. Which switching mode should be configured on the\nnew switches to provide error-free transport to the network?",
    "options": [
      {
        "key": "a",
        "text": "FragmentFree"
      },
      {
        "key": "b",
        "text": "Cut-through"
      },
      {
        "key": "c",
        "text": "FastForward"
      },
      {
        "key": "d",
        "text": "Store-and-forward"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Switch học MAC nguồn, lọc/chuyển tiếp theo MAC đích, unknown MAC → Flood; Store-and-forward kiểm tra lỗi đầy đủ; FragmentFree đợi 64 byte."
  },
  {
    "id": "BANK-300",
    "rawId": 300,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.1. Cơ chế hoạt động của Switch (L2)",
    "prompt": "What are the three distinct functions of layer 2 switching that increase available bandwidth on the network? (Choose three.)",
    "options": [
      {
        "key": "a",
        "text": "Loop avoidance"
      },
      {
        "key": "b",
        "text": "Address learning"
      },
      {
        "key": "c",
        "text": "Forwarding and filtering"
      },
      {
        "key": "d",
        "text": "Routing"
      },
      {
        "key": "e",
        "text": "IP addressing"
      },
      {
        "key": "f",
        "text": "Creating network loops"
      }
    ],
    "correctKeys": [
      "a",
      "b",
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Switch học MAC nguồn, lọc/chuyển tiếp theo MAC đích, unknown MAC → Flood; Store-and-forward kiểm tra lỗi đầy đủ; FragmentFree đợi 64 byte."
  },
  {
    "id": "BANK-301",
    "rawId": 301,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "You are working on a network design and determine that a new testing application requires multiple hosts that must be capable of sharing\ndata between each host and server running 10Mbps. Other departments use applications that require less than 3Mbps to the server. What\nshould you recommend?",
    "options": [
      {
        "key": "a",
        "text": "Use a switch with a 100Mbps uplink to the server and 10Mbps to the hosts."
      },
      {
        "key": "b",
        "text": "Replace the 10Mbps Ethernet hub with a 100Mbps Ethernet hub."
      },
      {
        "key": "c",
        "text": "Use a bridge to break up collision domains."
      },
      {
        "key": "d",
        "text": "Install a router between departments."
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: Nhiều host 10 Mbps cùng truy cập 1 server → luôn dùng **Switch** với **10 Mbps cho host + 100 Mbps uplink cho server** để xóa nghẽn cổ chai!"
  },
  {
    "id": "BANK-302",
    "rawId": 302,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "What technology is used by Catalyst switches to resolve topology loops and ensure that data flows properly through a single network path?",
    "options": [
      {
        "key": "a",
        "text": "STP"
      },
      {
        "key": "b",
        "text": "IGRP"
      },
      {
        "key": "c",
        "text": "Store-and-forward"
      },
      {
        "key": "d",
        "text": "RIP"
      },
      {
        "key": "e",
        "text": "Cut-through"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW. Mẹo liên quan: STP = Switch Loop (Layer 2); Split Horizon / TTL = Routing Loop (Layer 3); VTP = Đồng bộ VLAN. Đọc kỹ chữ 'switching loop' để không chọn nhầm 'routing loop'!"
  },
  {
    "id": "BANK-303",
    "rawId": 303,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Which of the following statements is true?",
    "options": [
      {
        "key": "a",
        "text": "A switch creates separate collision domains and separate broadcast domains. A router provides separate collision domains."
      },
      {
        "key": "b",
        "text": "A switch creates a single collision domain and a single broadcast domain. A router creates a single collision domain."
      },
      {
        "key": "c",
        "text": "A switch creates separate collision domains but one broadcast domain. A router provides a separate broadcast domain."
      },
      {
        "key": "d",
        "text": "A switch creates a single collision domain and separate broadcast domains. A router provides a separate broadcast domain as well."
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: Thần chú thi CCNA không bao giờ quên:\n- **Hub**: 1 CD, 1 BD.\n- **Switch**: Nhiều CD, **1 BD**.\n- **Router**: Nhiều CD, **Nhiều BD**."
  },
  {
    "id": "BANK-304",
    "rawId": 304,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.1. Cơ chế hoạt động của Switch (L2)",
    "prompt": "Which of the following is true regarding layer 2 switches? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "A switch is a multiport bridge."
      },
      {
        "key": "b",
        "text": "Switches learn IP addresses from each frame and filter the network using these addresses."
      },
      {
        "key": "c",
        "text": "Switches learn MAC addresses by examining the source address of each frame."
      },
      {
        "key": "d",
        "text": "A switch is a hub with more ports."
      }
    ],
    "correctKeys": [
      "a",
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Switch học MAC nguồn, lọc/chuyển tiếp theo MAC đích, unknown MAC → Flood; Store-and-forward kiểm tra lỗi đầy đủ; FragmentFree đợi 64 byte. Mẹo liên quan: Switch L2 = **Multiport Bridge** (tầng 2, chia Collision domain) + **Learn từ Source MAC** (không phải Hub, không học IP)."
  },
  {
    "id": "BANK-305",
    "rawId": 305,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.1. Cơ chế hoạt động của Switch (L2)",
    "prompt": "What does a switch do when a frame is received on an interface and the destination MAC is unknown?",
    "options": [
      {
        "key": "a",
        "text": "Drops the frame"
      },
      {
        "key": "b",
        "text": "Sends back a message to the originating station asking for a name resolution"
      },
      {
        "key": "c",
        "text": "Forwards the switch to the first available link"
      },
      {
        "key": "d",
        "text": "Floods the network with the frame looking for the device"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Switch học MAC nguồn, lọc/chuyển tiếp theo MAC đích, unknown MAC → Flood; Store-and-forward kiểm tra lỗi đầy đủ; FragmentFree đợi 64 byte. Mẹo liên quan: Gặp cụm `destination MAC is unknown` → đáp án luôn chứa từ khóa **Flood** (phát tràn để tìm thiết bị)."
  },
  {
    "id": "BANK-306",
    "rawId": 306,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.1. Cơ chế hoạt động của Switch (L2)",
    "prompt": "Which LAN switch type waits for the collision window to pass before looking up the destination hardware address in the MAC filter table and\nforwarding the frame?",
    "options": [
      {
        "key": "a",
        "text": "Store-and-forward"
      },
      {
        "key": "b",
        "text": "Cut-through"
      },
      {
        "key": "c",
        "text": "FragmentFree"
      },
      {
        "key": "d",
        "text": "FragmentCheck"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Switch học MAC nguồn, lọc/chuyển tiếp theo MAC đích, unknown MAC → Flood; Store-and-forward kiểm tra lỗi đầy đủ; FragmentFree đợi 64 byte."
  },
  {
    "id": "BANK-307",
    "rawId": 307,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Which of the following are spanning-tree switch port states? (Choose three.)",
    "options": [
      {
        "key": "a",
        "text": "Forwarding"
      },
      {
        "key": "b",
        "text": "FragmentFree"
      },
      {
        "key": "c",
        "text": "Learning"
      },
      {
        "key": "d",
        "text": "Cut-through"
      },
      {
        "key": "e",
        "text": "Listening"
      }
    ],
    "correctKeys": [
      "a",
      "c",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW."
  },
  {
    "id": "BANK-308",
    "rawId": 308,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Your core switch needs to be set as the root bridge of your network. What will make your core switch the root bridge?",
    "options": [
      {
        "key": "a",
        "text": "Setting the bridge priority to more than 32,768"
      },
      {
        "key": "b",
        "text": "Setting the bridge priority to less than 32,768"
      },
      {
        "key": "c",
        "text": "Setting the STP protocol lower"
      },
      {
        "key": "d",
        "text": "Setting the MAC address of the switch lower"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW. Mẹo liên quan: Trong STP, **NHỎ LÀ VUA**: Mặc định tất cả đều `32768`, muốn làm Root Bridge thì hạ Priority **< 32,768** (nhớ bước nhảy bội số 4096)."
  },
  {
    "id": "BANK-309",
    "rawId": 309,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "What purpose in a switched LAN does STP perform?",
    "options": [
      {
        "key": "a",
        "text": "Prevent routing loops in a network with redundant paths."
      },
      {
        "key": "b",
        "text": "Create multiple broadcast domains in a layer 2 switched network."
      },
      {
        "key": "c",
        "text": "Allow VLAN information to be passed in a trunked link."
      },
      {
        "key": "d",
        "text": "Prevent switching loops in a network with redundant switched paths."
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW. Mẹo liên quan: STP = Switch Loop (Layer 2); Split Horizon / TTL = Routing Loop (Layer 3); VTP = Đồng bộ VLAN. Đọc kỹ chữ 'switching loop' để không chọn nhầm 'routing loop'!"
  },
  {
    "id": "BANK-310",
    "rawId": 310,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.2. Thiết bị mạng, Miền đụng độ / Miền quảng bá & Duplex",
    "prompt": "Which of the following is a characteristic of having a network segment on a switch?",
    "options": [
      {
        "key": "a",
        "text": "The segment can translate from one media to a different media."
      },
      {
        "key": "b",
        "text": "All devices on a segment are part of a different broadcast domain."
      },
      {
        "key": "c",
        "text": "The segment is many collision domains."
      },
      {
        "key": "d",
        "text": "One device per segment can send frames to the switch at a time."
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Hub (L1) gom 1 Collision Domain; Switch/Bridge (L2) tách Collision nhưng giữ nguyên Broadcast; Router (L3) tách Broadcast Domain. Mẹo liên quan: 1 cổng Switch = 1 segment = 1 miền đụng độ → tại một thời điểm chỉ **1 thiết bị/segment** gửi frame tới Switch (nhưng nhiều cổng khác nhau gửi song song được)."
  },
  {
    "id": "BANK-311",
    "rawId": 311,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Judging by the outputs below, which switch device would be the spanning-tree root bridge?\nVAIL#sh spanning-tree\nSpanning tree enabled protocol ieee\nRoot ID    Priority    32768,   Address     0009.7ccf.a880\nHello Time   2 sec  Max Age 20 sec  Forward Delay 15 sec\nBreckenridge#sh spanning-tree\nSpanning tree enabled protocol ieee\nRoot ID    Priority    16384,  Address     0009.7ccf.a880\nHello Time   2 sec  Max Age 20 sec  Forward Delay 15 sec\nKeystone#sh spanning-tree\nSpanning tree enabled protocol ieee\nRoot ID    Priority   8192,  Address     0009.7ccf.a880\nHello Time   2 sec  Max Age 20 sec  Forward Delay 15 sec\nCopperMtn#sh spanning-tree\nSpanning tree enabled protocol ieee\nRoot ID    Priority    4096,  Address     0009.7ccf.a880\nHello Time   2 sec  Max Age 20 sec  Forward Delay 15 sec",
    "options": [
      {
        "key": "a",
        "text": "Vail"
      },
      {
        "key": "b",
        "text": "CopperMtn"
      },
      {
        "key": "c",
        "text": "Keystone"
      },
      {
        "key": "d",
        "text": "Breckenridge"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW."
  },
  {
    "id": "BANK-312",
    "rawId": 312,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "Nếu Host A muốn gửi gói tin đến Host B, địa chỉ đích nào sẽ ở trong khung (frame) dữ liệu khi nó vừa rời khỏi Host A?",
    "options": [
      {
        "key": "a",
        "text": "172.168.10.130"
      },
      {
        "key": "b",
        "text": "BB:BB:BB:BB:BB:BB"
      },
      {
        "key": "c",
        "text": "AA:AA:AA:AA:AA:AA"
      },
      {
        "key": "d",
        "text": "172.168.11.65"
      },
      {
        "key": "e",
        "text": "172.168.11.88"
      },
      {
        "key": "f",
        "text": "CC:CC:CC:CC:CC:CC"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [
      "img_556.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Nhớ bảng đối chiếu sơ đồ Host A–R2–R1–Host B: **A = `AA` → R2 = `BB` → R1 = `CC` → B = `DD`**. Rời A để đi sang B thì MAC đích chặng đầu chắc chắn là **`BB`**!"
  },
  {
    "id": "BANK-313",
    "rawId": 313,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "If host A want to send packet to host B, what will the destination IP address be in the packet when it leaves host A?",
    "options": [
      {
        "key": "a",
        "text": "172.168.11.65"
      },
      {
        "key": "b",
        "text": "AA:AA:AA:AA:AA:AA"
      },
      {
        "key": "c",
        "text": "CC:CC:CC:CC:CC:CC"
      },
      {
        "key": "d",
        "text": "172.168.11.88"
      },
      {
        "key": "e",
        "text": "BB:BB:BB:BB:BB:BB"
      },
      {
        "key": "f",
        "text": "172.168.10.130"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_560.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: **Destination IP** luôn luôn là IP của **đích đến cuối cùng** (gửi đến Host B → chọn ngay IP của Host B = `172.168.11.88`), bất kể đi qua bao nhiêu Router!"
  },
  {
    "id": "BANK-314",
    "rawId": 314,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "If host A want to send packet to host B, what will the source address be in the frame when it leaves Router R1?",
    "options": [
      {
        "key": "a",
        "text": "172.168.10.130"
      },
      {
        "key": "b",
        "text": "172.168.11.65"
      },
      {
        "key": "c",
        "text": "172.168.11.88"
      },
      {
        "key": "d",
        "text": "BB:BB:BB:BB:BB:BB"
      },
      {
        "key": "e",
        "text": "CC:CC:CC:CC:CC:CC"
      },
      {
        "key": "f",
        "text": "AA:AA:AA:AA:AA:AA"
      }
    ],
    "correctKeys": [
      "e"
    ],
    "images": [
      "img_564.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Source address in the **frame** leaving **Router R1** = MAC cổng ra của chính **R1** = **`CC:CC:CC:CC:CC:CC`**."
  },
  {
    "id": "BANK-315",
    "rawId": 315,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "Host A on subnet Teachers transmits a packet to host C on subnet Students. Which Layer 2 and Layer 3 addresses are contained in the PDUs\nthat are transmitted from host B to the router?",
    "options": [
      {
        "key": "a",
        "text": "Destination MAC: 00-00-0c-94-36-cc Source MAC: 00-00-0c-94-36-aa Destination IP: 172.16.20.100 Source IP: 172.16.10.100"
      },
      {
        "key": "b",
        "text": "Destination MAC: 00-00-0c-94-36-ab Source MAC: 00-00-0c-94-36-cc Destination IP: 172.16.20.100 Source IP: 172.16.10.100"
      },
      {
        "key": "c",
        "text": "Destination MAC: 00-00-0c-94-36-cd Source MAC: 00-00-0c-94-36-aa Destination IP: 172.16.20.100 Source IP: 172.16.10.100"
      },
      {
        "key": "d",
        "text": "Destination MAC: 00-00-0c-94-36-ab Source MAC: 00-00-0c-94-36-aa Destination IP: 172.16.20.100 Source IP: 172.16.10.100"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_568.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: So sánh nhanh với Câu 103:\n- **Chặng Host A → Router (Q315)**: Src MAC = `..-aa`, Dest MAC = cổng vào Fa0 **`..-ab`**.\n- **Chặng Router → Host D (Q103)**: Src MAC = cổng ra Fa1 **`..-cd`**, Dest MAC = `..-dd`."
  },
  {
    "id": "BANK-316",
    "rawId": 316,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "What need to configure on a host can help communicate with hosts in other networks.",
    "options": [
      {
        "key": "a",
        "text": "DNS"
      },
      {
        "key": "b",
        "text": "Subnetmask"
      },
      {
        "key": "c",
        "text": "IP"
      },
      {
        "key": "d",
        "text": "The default gateway"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Muốn ra khỏi mạng nội bộ sang **mạng khác (other networks)** → bắt buộc phải có **Default Gateway** (cổng ra của Router)!"
  },
  {
    "id": "BANK-317",
    "rawId": 317,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "A user is attempting to access http://www.cisco.com/ without success. Which two configuration values must be set on the host to allow this\naccess? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "The default gateway"
      },
      {
        "key": "b",
        "text": "Source port and Destination port"
      },
      {
        "key": "c",
        "text": "Source MAC and Destination MAC"
      },
      {
        "key": "d",
        "text": "DNS Server"
      }
    ],
    "correctKeys": [
      "a",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Truy cập website bằng **tên miền** trên Internet luôn cần bộ đôi: **DNS Server** (đổi tên → IP) + **Default Gateway** (mở cửa ra Internet)."
  },
  {
    "id": "BANK-318",
    "rawId": 318,
    "chapter": "2",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "PC Sales can not connect to ServerA in Marketing, which is wrong IP?",
    "options": [
      {
        "key": "a",
        "text": "192.168.1.86"
      },
      {
        "key": "b",
        "text": "192.168.1.81"
      },
      {
        "key": "c",
        "text": "192.168.1.41"
      },
      {
        "key": "d",
        "text": "192.168.1.87"
      },
      {
        "key": "e",
        "text": "192.168.1.30"
      },
      {
        "key": "f",
        "text": "192.168.1.42"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_572.png"
    ],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần."
  },
  {
    "id": "BANK-319",
    "rawId": 319,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "If host B want to send packet to host A, what will the destination IP address be in the packet when it leaves host B?",
    "options": [
      {
        "key": "a",
        "text": "172.168.11.88"
      },
      {
        "key": "b",
        "text": "172.168.10.130"
      },
      {
        "key": "c",
        "text": "172.168.10.99"
      },
      {
        "key": "d",
        "text": "AA:AA:AA:AA:AA:AA"
      },
      {
        "key": "e",
        "text": "CC:CC:CC:CC:CC:CC"
      },
      {
        "key": "f",
        "text": "BB:BB:BB:BB:BB:BB"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [
      "img_577.png"
    ],
    "warningNote": "Key Moodle: `172.168.11.88` *(Đúng kỹ thuật là **`172.168.10.99`** — IP của Host A!)*.",
    "hint": "Gợi ý hướng tư duy: Hiểu đúng bản chất: **Host B → Host A** thì Dest IP = IP của **Host A (`172.168.10.99`)**. Đồng thời nhớ dấu chấm than ⚠️ Moodle bị cài nhầm sang `172.168.11.88` (key câu 313)!"
  },
  {
    "id": "BANK-320",
    "rawId": 320,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "If host A want to send packet to host B, what will the destination address be in the frame when it leaves Router R1?",
    "options": [
      {
        "key": "a",
        "text": "BB:BB:BB:BB:BB:BB"
      },
      {
        "key": "b",
        "text": "172.168.10.130"
      },
      {
        "key": "c",
        "text": "172.168.11.65"
      },
      {
        "key": "d",
        "text": "172.168.11.88"
      },
      {
        "key": "e",
        "text": "AA:AA:AA:AA:AA:AA"
      },
      {
        "key": "f",
        "text": "DD:DD:DD:DD:DD:DD"
      }
    ],
    "correctKeys": [
      "f"
    ],
    "images": [
      "img_581.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Bộ đôi rời R1 (chiều A → B): **Source MAC = R1 (`CC:..`)** [Q151/314], **Destination MAC = Host B (`DD:..`)** [Q320]."
  },
  {
    "id": "BANK-321",
    "rawId": 321,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "If host A want to send packet to host B, what is the gateway in host A?",
    "options": [
      {
        "key": "a",
        "text": "172.168.10.129"
      },
      {
        "key": "b",
        "text": "172.168.11.88"
      },
      {
        "key": "c",
        "text": "172.168.10.130"
      },
      {
        "key": "d",
        "text": "172.168.10.99"
      },
      {
        "key": "e",
        "text": "172.168.10.65"
      },
      {
        "key": "f",
        "text": "172.168.11.65"
      }
    ],
    "correctKeys": [
      "e"
    ],
    "images": [
      "img_585.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Gateway của Host nào thì phải **cùng mạng con** với Host đó! Host A (`172.168.10.99/26`) → Gateway là cổng LAN R2 (`172.168.10.65`)."
  },
  {
    "id": "BANK-322",
    "rawId": 322,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "If host B want to send packet to host A, what is the gateway in host B?",
    "options": [
      {
        "key": "a",
        "text": "172.168.10.99"
      },
      {
        "key": "b",
        "text": "172.168.10.130"
      },
      {
        "key": "c",
        "text": "172.168.10.65"
      },
      {
        "key": "d",
        "text": "172.168.11.65"
      },
      {
        "key": "e",
        "text": "172.168.10.129"
      },
      {
        "key": "f",
        "text": "172.168.11.88"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_589.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Host B có đuôi mạng `172.168.11.x` → Gateway của nó phải cùng mạng `172.168.11.x` là **`172.168.11.65`** (cổng LAN R1)."
  },
  {
    "id": "BANK-323",
    "rawId": 323,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Network 206.143.5.0 was assigned to the Acme Company to connect to its ISP. The administrator of Acme would like to configure one router\nwith the commands to access the Internet. Which commands could be configured on the Gateway router to allow Internet access to the\nentire network? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "Gateway(config)#router rip"
      },
      {
        "key": "b",
        "text": "Gateway(config)#ip default-network 206.143.5.0"
      },
      {
        "key": "c",
        "text": "Gateway(config)#ip route 206.143.5.0 255.255.255.0 default"
      },
      {
        "key": "d",
        "text": "Gateway(config)#router rip"
      },
      {
        "key": "e",
        "text": "Gateway(config-router)#network 206.143.5.0 default"
      },
      {
        "key": "f",
        "text": "Gateway(config-router)#network 206.143.5.0"
      },
      {
        "key": "g",
        "text": "Gateway(config)#ip route 0.0.0.0 0.0.0.0 206.143.5.2"
      }
    ],
    "correctKeys": [
      "b",
      "g"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Hai lệnh tạo đường ra Internet (Default Route) chuẩn Cisco ở mode `(config)#`: `ip route 0.0.0.0 0.0.0.0 <next-hop>` và `ip default-network <mạng ISP>`."
  },
  {
    "id": "BANK-324",
    "rawId": 324,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "What command is used to stop RIP routing updates from exiting out an interface but still receive RIP route updates?",
    "options": [
      {
        "key": "a",
        "text": "Router(config-router)#passive-interface s0"
      },
      {
        "key": "b",
        "text": "Router(config-router)#no routing updates"
      },
      {
        "key": "c",
        "text": "Router(config-if)#passive-interface"
      },
      {
        "key": "d",
        "text": "Router(config-if)#no routing"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Nhớ đúng 2 chi tiết của lệnh chặn gửi RIP update: từ khóa `passive-interface <port>` và PHẢI ở prompt **`(config-router)#`** (không phải `(config-if)#`)."
  },
  {
    "id": "BANK-325",
    "rawId": 325,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "Host_A want to send data to the HTTPS server as shown in the graphic below. What is gateway in HostA ? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "The IP address of the HTTPS server"
      },
      {
        "key": "b",
        "text": "The IP address of RouterA’s Fa0/0 interface"
      },
      {
        "key": "c",
        "text": "The IP address of RouterA’s Fa0/1 interface"
      },
      {
        "key": "d",
        "text": "The IP address of the Switch"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [
      "img_596.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Gateway = **IP cổng Router cùng phía với Host**. Host_A nối vào cổng `Fa0/0` → Gateway của Host_A là **IP của `RouterA's Fa0/0`**."
  },
  {
    "id": "BANK-326",
    "rawId": 326,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Which of the following statements are true regarding the command ip route 172.16.4.0\n255.255.255.0 192.168.4.2? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "The command is used to establish a stub network."
      },
      {
        "key": "b",
        "text": "The default administrative distance is used."
      },
      {
        "key": "c",
        "text": "The subnet mask for the source address is 255.255.255.0."
      },
      {
        "key": "d",
        "text": "The command is used to establish a static route."
      },
      {
        "key": "e",
        "text": "The command is used to configure the default route."
      }
    ],
    "correctKeys": [
      "b",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Lệnh `ip route <đích> <mask đích> <next-hop>` (không có số AD ở cuối) = **Static route** + **AD mặc định (1)**. Chú ý né bẫy chữ `source` và `default route`!"
  },
  {
    "id": "BANK-327",
    "rawId": 327,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "What destination addresses will be used by Host_A to send data to the HTTPS server as shown in the graphic below? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "The IP address of the HTTPS server"
      },
      {
        "key": "b",
        "text": "The IP address of RouterA’s Fa0/0 interface"
      },
      {
        "key": "c",
        "text": "The IP address of the switch"
      },
      {
        "key": "d",
        "text": "The MAC address of the HTTPS server"
      },
      {
        "key": "e",
        "text": ""
      },
      {
        "key": "f",
        "text": "The MAC address of RouterA’s Fa0/0 interface"
      }
    ],
    "correctKeys": [
      "a",
      "f"
    ],
    "images": [
      "img_600.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Công thức vàng gửi khác mạng: **IP của ĐÍCH CUỐI (HTTPS Server)** + **MAC của CỔNG ROUTER GẦN NHẤT (Fa0/0)**!"
  },
  {
    "id": "BANK-328",
    "rawId": 328,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Which of the following is true regarding the following output? (Choose two.)\n04:06:16: RIP: received v1 update from 192.168.40.2 on Serial0/1\n04:06:16:      192.168.50.0 in 16 hops (inaccessible)\n04:06:40: RIP: sending v1 update to 255.255.255.255 via FastEthernet0/0 (192.168.30.1)\n04:06:40: RIP: build update entries\n04:06:40:       network 192.168.20.0 metric 1\n04:06:40:       network 192.168.40.0 metric 1\n04:06:40:       network 192.168.50.0 metric 16\n04:06:40: RIP: sending v1 update to 255.255.255.255 via Serial0/1 (192.168.40.1)",
    "options": [
      {
        "key": "a",
        "text": "A ping to 192.168.50.1 will be successful."
      },
      {
        "key": "b",
        "text": "There are at least two routers exchanging information."
      },
      {
        "key": "c",
        "text": "There are three interfaces on the router participating in this update."
      },
      {
        "key": "d",
        "text": "A ping to 192.168.40.2 will be successful."
      }
    ],
    "correctKeys": [
      "b",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Đọc log `debug ip rip`: thấy `received from 192.168.40.2` ⇒ chắc chắn có ≥ 2 router và ping `.40.2` thông; thấy `metric 16` ⇒ chắc chắn KHÔNG ping được `.50.1`!"
  },
  {
    "id": "BANK-329",
    "rawId": 329,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "What is split horizon?",
    "options": [
      {
        "key": "a",
        "text": "Information about a route should not be sent back in the direction from which the original update came."
      },
      {
        "key": "b",
        "text": "It holds the regular updates from broadcasting to a downed link."
      },
      {
        "key": "c",
        "text": "It prevents regular update messages from reinstating a route that has gone down."
      },
      {
        "key": "d",
        "text": "It splits the traffic when you have a large bus (horizon) physical network."
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing."
  },
  {
    "id": "BANK-330",
    "rawId": 330,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Using the graphic from question 4, which of the following would be true if HostA is trying to communicate to HostC and interface Fa0/0 of\nRouter C goes down? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "RouterC will use ICMP to inform HostA, RouterA, and RouterB that HostB cannot be reached."
      },
      {
        "key": "b",
        "text": "RouterC will use ICMP to inform RouterB that HostB cannot be reached."
      },
      {
        "key": "c",
        "text": "RouterC will send a Source Quench message type."
      },
      {
        "key": "d",
        "text": "RouterC will send a Router Selection message type."
      },
      {
        "key": "e",
        "text": "RouterC will send a Destination Unreachable message type."
      },
      {
        "key": "f",
        "text": "RouterC will use an ICMP to inform HostA that HostB cannot be reached."
      }
    ],
    "correctKeys": [
      "e",
      "f"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Cổng Router tới đích bị down → **ICMP báo thẳng về máy gửi (HostA)** + loại tin nhắn là **Destination Unreachable**!"
  },
  {
    "id": "BANK-331",
    "rawId": 331,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Which statement is true regarding classless routing protocols? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "IGRP supports classless routing within the same autonomous system."
      },
      {
        "key": "b",
        "text": "RIPv2 supports classless routing."
      },
      {
        "key": "c",
        "text": "RIPv1 is a classless routing protocol."
      },
      {
        "key": "d",
        "text": "The use of discontiguous networks is not allowed."
      },
      {
        "key": "e",
        "text": "The use of variable length subnet masks is permitted."
      }
    ],
    "correctKeys": [
      "b",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Phân loại nhớ trong 1 giây: **Classful** chỉ có 2 ông già (RIPv1, IGRP); **Classless** có RIPv2, EIGRP, OSPF (gửi kèm mask ⇒ hỗ trợ VLSM, CIDR và discontiguous network)."
  },
  {
    "id": "BANK-332",
    "rawId": 332,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Which two of the following are true regarding the distance-vector and link-state routing protocols?",
    "options": [
      {
        "key": "a",
        "text": "Distance vector sends its complete routing table out all active interfaces on periodic time intervals."
      },
      {
        "key": "b",
        "text": "Distance vector sends updates containing the state of their own links to all routers in the internetwork."
      },
      {
        "key": "c",
        "text": "Link state sends updates containing the state of their own links to all routers in the internetwork."
      },
      {
        "key": "d",
        "text": "Link state sends its complete routing table out all active interfaces on periodic time intervals."
      }
    ],
    "correctKeys": [
      "a",
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Ghi nhớ đối xứng: **Distance Vector** = định kỳ gửi *toàn bộ routing table* cho hàng xóm; **Link State** = gửi *trạng thái link của mình (LSA)* cho toàn mạng."
  },
  {
    "id": "BANK-333",
    "rawId": 333,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Which command displays RIP routing updates?",
    "options": [
      {
        "key": "a",
        "text": "show protocols"
      },
      {
        "key": "b",
        "text": "show ip route"
      },
      {
        "key": "c",
        "text": "debug ip route"
      },
      {
        "key": "d",
        "text": "debug ip rip"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing."
  },
  {
    "id": "BANK-334",
    "rawId": 334,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "What does RIPv2 use to prevent routing loops? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "Holddown timers"
      },
      {
        "key": "b",
        "text": "Classless masking"
      },
      {
        "key": "c",
        "text": "Authentication"
      },
      {
        "key": "d",
        "text": "CIDR"
      },
      {
        "key": "e",
        "text": "Split horizon"
      }
    ],
    "correctKeys": [
      "a",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing."
  },
  {
    "id": "BANK-335",
    "rawId": 335,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "A network administrator views the output from the show ip route commanA network that is advertised by both RIP and IGRP appears in the\nrouting table flagged as an IGRP routWhy is the RIP route to this network not used in the routing table?",
    "options": [
      {
        "key": "a",
        "text": "The IGRP route has fewer hops."
      },
      {
        "key": "b",
        "text": "RIP has a higher metric value for that route."
      },
      {
        "key": "c",
        "text": "IGRP has a lower administrative distance."
      },
      {
        "key": "d",
        "text": "IGRP has a faster update timer."
      },
      {
        "key": "e",
        "text": "The RIP path has a routing loop."
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Khác giao thức (RIP vs IGRP vs OSPF) → so **AD nhỏ hơn** (IGRP 100 < RIP 120). Cùng 1 giao thức → mới so **Metric nhỏ hơn**."
  },
  {
    "id": "BANK-336",
    "rawId": 336,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "You type debug ip rip on your router console and see that 172.16.10.0 is being advertised to you with a metric of 16. What does this mean?",
    "options": [
      {
        "key": "a",
        "text": "The route is inaccessible."
      },
      {
        "key": "b",
        "text": "The route is 16 hops away."
      },
      {
        "key": "c",
        "text": "The route has a delay of 16 microseconds."
      },
      {
        "key": "d",
        "text": "The route is queued at 16 messages a second."
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Quy tắc bất biến của RIP: **1–15 hop = đi được; 16 hop = Infinity = Inaccessible (không tới được / mạng chết)**."
  },
  {
    "id": "BANK-337",
    "rawId": 337,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "IGRP uses which of the following as default parameters for finding the best path to a remote network? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "STP"
      },
      {
        "key": "b",
        "text": "Path bandwidth value"
      },
      {
        "key": "c",
        "text": "Hop count"
      },
      {
        "key": "d",
        "text": "Cumulative interface delay"
      },
      {
        "key": "e",
        "text": "MTU"
      }
    ],
    "correctKeys": [
      "b",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Nhớ metric mặc định của 3 giao thức lớn: **RIP** = Hop count; **OSPF** = Cost (Bandwidth); **IGRP / EIGRP** = **Bandwidth + Delay** (nhớ tắt: *Bánh Dày* = Bandwidth & Delay!)."
  },
  {
    "id": "BANK-338",
    "rawId": 338,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "The corporate router receives an IP packet with a source IP address of 192.168.214.20 and a destination address of 192.168.22.3. Looking at\nthe output from the Corporate router, what will the router do with this packet?\nCorp#sh ip route\n[output cut]\nR    192.168.215.0 [120/2] via 192.168.20.2, 00:00:23, Serial0/0\nR    192.168.115.0 [120/1] via 192.168.20.2, 00:00:23, Serial0/0\nR    192.168.30.0 [120/1] via 192.168.20.2, 00:00:23, Serial0/0\nC    192.168.20.0 is directly connected, Serial0/0\nC    192.168.214.0 is directly connected, FastEthernet0/0",
    "options": [
      {
        "key": "a",
        "text": "The router will broadcast looking for the destination."
      },
      {
        "key": "b",
        "text": "The packets will be routed out the S0/0 interface."
      },
      {
        "key": "c",
        "text": "The packets will be routed out the Fa0/0 interface."
      },
      {
        "key": "d",
        "text": "The packets will be discarded."
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Khác biệt sống còn giữa Switch & Router: Switch không biết MAC đích → **Flood**; Router không thấy IP đích trong `sh ip route` (và không có default route) → **Discard (Drop)**!"
  },
  {
    "id": "BANK-339",
    "rawId": 339,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "If your routing table has a static, a RIP, and an IGRP route to the same network, which route will be used to route packets by default?",
    "options": [
      {
        "key": "a",
        "text": "RIP route"
      },
      {
        "key": "b",
        "text": "They will all load-balance."
      },
      {
        "key": "c",
        "text": "IGRP route"
      },
      {
        "key": "d",
        "text": "Static route"
      },
      {
        "key": "e",
        "text": "Any available route"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: So sánh nhanh AD: **Static (1)** < IGRP (100) < RIP (120) ⇒ Static luôn thắng mọi giao thức định tuyến động!"
  },
  {
    "id": "BANK-340",
    "rawId": 340,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "You have the following routing tablWhich of the following networks will not be placed in the neighbor routing table?\nR    192.168.30.0/24 [120/1] via 192.168.40.1, 00:00:12, Serial0\nC    192.168.40.0/24 is directly connected, Serial0\n172.16.0.0/24 is subnetted, 1 subnets\nC       172.16.30.0 is directly connected, Loopback0\nR    192.168.20.0/24 [120/1] via 192.168.40.1, 00:00:12, Serial0\nR    10.0.0.0/8 [120/15] via 192.168.40.1, 00:00:07, Serial0\nC    192.168.50.0/24 is directly connected, Ethernet0",
    "options": [
      {
        "key": "a",
        "text": "192.168.30.0"
      },
      {
        "key": "b",
        "text": "10.0.0.0"
      },
      {
        "key": "c",
        "text": "All of them will be placed in the neighbor routing table."
      },
      {
        "key": "d",
        "text": "172.16.30.0"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Thấy bảng `sh ip route` hỏi mạng nào hàng xóm KHÔNG học được qua RIP → lia mắt tìm ngay dòng có **`[120/15]`** (vì `15 + 1 = 16` = RIP tử thần!)."
  },
  {
    "id": "BANK-341",
    "rawId": 341,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Two connected routers are configured with RIP routing. What will be the result when a router receives a routing update that contains a\nhigher-cost path to a network already in its routing table?",
    "options": [
      {
        "key": "a",
        "text": "The updated information will replace the existing routing table entry."
      },
      {
        "key": "b",
        "text": "The update will be ignored and no further action will occur."
      },
      {
        "key": "c",
        "text": "The existing routing table entry will be deleted from the routing table and all routers will exchange routing updates to reach convergence."
      },
      {
        "key": "d",
        "text": "The updated information will be added to the existing routing table."
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: RIP nhận tuyến mới: Metric **nhỏ hơn** → thay thế; **bằng nhau** → load-balance; **lớn hơn** (higher-cost) → **ignore (bỏ qua)**!"
  },
  {
    "id": "BANK-342",
    "rawId": 342,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "What is route poisoning?",
    "options": [
      {
        "key": "a",
        "text": "It prevents regular update messages from reinstating a route that has just come up."
      },
      {
        "key": "b",
        "text": "It describes when a router sets the metric for a downed link to infinity."
      },
      {
        "key": "c",
        "text": "It is information received from a router that can’t be sent back to the originating router."
      },
      {
        "key": "d",
        "text": "It sends back the protocol received from a router as a poison pill, which stops the regular updates."
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Thấy từ khóa **`Route Poisoning`** → tìm ngay cụm **`metric ... to infinity`** (gán metric = vô cực / 16 cho đường bị sập)."
  },
  {
    "id": "BANK-343",
    "rawId": 343,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Which of the following is true regarding RIPv2?",
    "options": [
      {
        "key": "a",
        "text": "It has the same timers as RIPv1."
      },
      {
        "key": "b",
        "text": "It has a lower administrative distance than RIPv1."
      },
      {
        "key": "c",
        "text": "It converges faster than RIPv1."
      },
      {
        "key": "d",
        "text": "It is harder to configure than RIPv1."
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: RIPv1 và RIPv2 cùng cha cùng mẹ: **Cùng AD (120), cùng Max Hop (15), cùng Timers (30/180/180/240s)** — chỉ khác ở Classless/VLSM, Multicast `224.0.0.9` và Authentication."
  },
  {
    "id": "BANK-344",
    "rawId": 344,
    "chapter": "1",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "What destination addresses will be used by HTTP Server reply data to the HostA as shown in the graphic below? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "The IP address of RouterA’s Fa0/1 interface"
      },
      {
        "key": "b",
        "text": "The MAC address of the HostA"
      },
      {
        "key": "c",
        "text": "The IP address of the HostA"
      },
      {
        "key": "d",
        "text": "The IP address of the switch"
      },
      {
        "key": "e",
        "text": ""
      },
      {
        "key": "f",
        "text": "The MAC address of RouterA’s Fa0/1 interface"
      }
    ],
    "correctKeys": [
      "c",
      "f"
    ],
    "images": [
      "img_625.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Nhìn kỹ chiều truyền ở cặp **Q327 vs Q344**:\n- HostA → Server (Q327): IP Server + MAC **`Fa0/0`**.\n- Server → HostA (Q344): IP HostA + MAC **`Fa0/1`** (Gateway phía Server)!"
  },
  {
    "id": "BANK-345",
    "rawId": 345,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Which of the following is true regarding VLANs?",
    "options": [
      {
        "key": "a",
        "text": "You must have at least two VLANs defined in every Cisco switched network."
      },
      {
        "key": "b",
        "text": "All VLANs are configured at the fastest switch and, by default, propagate this information to all other switches."
      },
      {
        "key": "c",
        "text": "VTP is used to send VLAN information to switches in a configured VTP domain."
      },
      {
        "key": "d",
        "text": "You should not have more than 10 switches in the same VTP domain."
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Nhớ đúng bản chất VTP: Đồng bộ thông tin VLAN giữa các Switch trong **cùng một VTP domain đã cấu hình** thông qua các đường Trunk."
  },
  {
    "id": "BANK-346",
    "rawId": 346,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "According to the graphic below, which of the following describes the router port configuration and the switch port configuration as shown in\nthe topology? (Choose three.)",
    "options": [
      {
        "key": "a",
        "text": "The router port connected to the switch is configured at 10Mbps."
      },
      {
        "key": "b",
        "text": "The router port connected to the switch is configured using subinterfaces."
      },
      {
        "key": "c",
        "text": "The switch port connected to the router is configured as a trunking port."
      },
      {
        "key": "d",
        "text": "The router WAN port is configured as a trunk port."
      },
      {
        "key": "e",
        "text": "The switch port connected to the hosts are configured as access ports."
      },
      {
        "key": "f",
        "text": "The switch port connected to the hub is configured as full duplex."
      }
    ],
    "correctKeys": [
      "b",
      "c",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Bộ 3 cấu hình ROAS thuộc lòng: **Router → Subinterfaces**; **Switch–Router → Trunk port**; **Switch–Host → Access ports**."
  },
  {
    "id": "BANK-347",
    "rawId": 347,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "A switch has been configured for three different VLANs: VLAN2, VLAN3, and VLAN4. A router has been added to provide communication\nbetween the VLANs. What type of interface is necessary on the router if only one connection is to be made between the router and the\nswitch?",
    "options": [
      {
        "key": "a",
        "text": "1Gbps Ethernet"
      },
      {
        "key": "b",
        "text": "10Mbps Ethernet"
      },
      {
        "key": "c",
        "text": "100Mbps Ethernet"
      },
      {
        "key": "d",
        "text": "56Kbps Serial"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-348",
    "rawId": 348,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "You want to improve network performance by increasing the bandwidth available to hosts and limit the size of the broadcast domains. Which\nof the following options will achieve this goal?",
    "options": [
      {
        "key": "a",
        "text": "Switches"
      },
      {
        "key": "b",
        "text": "Bridges"
      },
      {
        "key": "c",
        "text": "Switches configured with VLANs"
      },
      {
        "key": "d",
        "text": "Managed hubs"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-349",
    "rawId": 349,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Which of the following protocols are used to configure trunking on a switch? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "VLAN"
      },
      {
        "key": "b",
        "text": "VLAN Trunk Protocol"
      },
      {
        "key": "c",
        "text": "802.1Q"
      },
      {
        "key": "d",
        "text": "ISL"
      }
    ],
    "correctKeys": [
      "c",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Hỏi giao thức đóng gói đường Trunk (Trunking protocol) → luôn chốt cặp đôi **802.1Q & ISL**. Đừng để chữ 'Trunk' trong VTP đánh lừa!"
  },
  {
    "id": "BANK-350",
    "rawId": 350,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "When a new trunk link is configured on an IOS-based switch, which VLANs are allowed over the link?",
    "options": [
      {
        "key": "a",
        "text": "Each single VLAN, or VLAN range, must be specified with the vtp domain command."
      },
      {
        "key": "b",
        "text": "Each single VLAN, or VLAN range, must be specified with the vlan database command."
      },
      {
        "key": "c",
        "text": "Each single VLAN, or VLAN range, must be specified with the switchport mode command."
      },
      {
        "key": "d",
        "text": "By default, all VLANs are allowed on the trunk."
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Mặc định trên cổng Trunk Cisco IOS: **ALL VLANs are allowed** (cho qua tất cả, trừ khi admin tự tay lọc lại bằng `switchport trunk allowed vlan`)."
  },
  {
    "id": "BANK-351",
    "rawId": 351,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Which switching technology reduces the size of a broadcast domain?",
    "options": [
      {
        "key": "a",
        "text": "STP"
      },
      {
        "key": "b",
        "text": "VLANs"
      },
      {
        "key": "c",
        "text": "ISL"
      },
      {
        "key": "d",
        "text": "802.1Q"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Thấy cụm 'reduces the size of a broadcast domain' trong phần Switching → đáp án chắc chắn là **VLANs**!"
  },
  {
    "id": "BANK-352",
    "rawId": 352,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "What VTP mode allows you to change VLAN information on the switch?",
    "options": [
      {
        "key": "a",
        "text": "Transparent"
      },
      {
        "key": "b",
        "text": "Client"
      },
      {
        "key": "c",
        "text": "STP"
      },
      {
        "key": "d",
        "text": "Server"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Ba chế độ VTP: **Server** = quyền thêm/sửa/xóa & phân phát (mặc định); **Client** = chỉ nhận không được sửa; **Transparent** = 'trong suốt', đứng ngoài chỉ chuyển tiếp hộ."
  },
  {
    "id": "BANK-353",
    "rawId": 353,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "VLAN membership information into Ethernet frames?",
    "options": [
      {
        "key": "a",
        "text": "Switch(config-if)#switchport trunk encapsulation isl"
      },
      {
        "key": "b",
        "text": "Switch(config)#switchport trunk encapsulation isl"
      },
      {
        "key": "c",
        "text": "Switch(config-if)#switchport trunk encapsulation dot1q"
      },
      {
        "key": "d",
        "text": "Switch(config)#switchport trunk encapsulation dot1q"
      },
      {
        "key": "e",
        "text": "Switch(config-if)#switchport trunk encapsulation ietf"
      },
      {
        "key": "f",
        "text": "Switch(config)#switchport trunk encapsulation ietf"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Kiểm tra lệnh trunk 802.1Q bằng 2 chốt chặn: (1) Phải có **`(config-if)#`** và (2) kết thúc bằng **`dot1q`** (không phải `isl` hay `ietf`)."
  },
  {
    "id": "BANK-354",
    "rawId": 354,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Which of the following is true regarding VTP?",
    "options": [
      {
        "key": "a",
        "text": "VTP is on by default with a domain name of Cisco on all Cisco switches."
      },
      {
        "key": "b",
        "text": "All switches are VTP transparent by default."
      },
      {
        "key": "c",
        "text": "All switches are VTP servers by default."
      },
      {
        "key": "d",
        "text": "All switches are VTP clients by default."
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Mặc định VTP trên mọi Switch Cisco: Mode = **Server**, Domain = **NULL (trống)**, Revision = **0**, Pruning = **Off**."
  },
  {
    "id": "BANK-355",
    "rawId": 355,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Which protocol reduces administrative overhead in a switched network by allowing the configuration of a new VLAN to be distributed to all\nthe switches in a domain?",
    "options": [
      {
        "key": "a",
        "text": "VTP"
      },
      {
        "key": "b",
        "text": "DHCP"
      },
      {
        "key": "c",
        "text": "STP"
      },
      {
        "key": "d",
        "text": "ISL"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Phân biệt bộ ba chữ cái trên Switch: VLAN = chia miền broadcast; STP = chống loop; VTP = đồng bộ/phân phối thông tin VLAN."
  },
  {
    "id": "BANK-356",
    "rawId": 356,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Which of the following commands sets a trunk port on a 2950 switch?",
    "options": [
      {
        "key": "a",
        "text": "trunk on"
      },
      {
        "key": "b",
        "text": "trunk all"
      },
      {
        "key": "c",
        "text": "switchport mode trunk"
      },
      {
        "key": "d",
        "text": "switchport trunk on"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-357",
    "rawId": 357,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Which of the following is an IEEE standard for frame VLAN tagging?",
    "options": [
      {
        "key": "a",
        "text": "802.1Q"
      },
      {
        "key": "b",
        "text": "802.3Z"
      },
      {
        "key": "c",
        "text": "ISL"
      },
      {
        "key": "d",
        "text": "802.3U"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-358",
    "rawId": 358,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "You connect a host to a switch port, but the new host cannot log into the server that is plugged into the same switch. What could the\nproblem be? (Choose the most likely answer.)",
    "options": [
      {
        "key": "a",
        "text": "The router is not configured for the new host."
      },
      {
        "key": "b",
        "text": "The host has an invalid MAC address."
      },
      {
        "key": "c",
        "text": "The VTP configuration on the switch is not updated for the new host."
      },
      {
        "key": "d",
        "text": "The switch port the host is connected to is not configured to the correct VLAN membership."
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Cắm máy mới vào CÙNG Switch mà không thấy Server → nghi ngờ đầu tiên số 1 luôn là: **Cổng đó chưa gán đúng VLAN (VLAN membership)**!"
  },
  {
    "id": "BANK-359",
    "rawId": 359,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "According to the graphic, which three commands can be used to establish a link with the router’s Fast Ethernet interface using the IEEE\nversion of frame tagging?",
    "options": [
      {
        "key": "a",
        "text": "Switch(config-if)#switchport access vlan 1"
      },
      {
        "key": "b",
        "text": "Switch(config-if)#switchport mode access"
      },
      {
        "key": "c",
        "text": "Switch(config-if)#switchport mode trunk"
      },
      {
        "key": "d",
        "text": "Switch(config)#interface fastethernet 0/1"
      },
      {
        "key": "e",
        "text": "Switch(config-if)#switchport trunk encapsulation isl"
      },
      {
        "key": "f",
        "text": "Switch(config-if)#switchport trunk encapsulation dot1q"
      }
    ],
    "correctKeys": [
      "c",
      "d",
      "f"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Công thức 3 bước bật Trunk chuẩn IEEE trên Switch Cisco: **Vào cổng (`int fa0/1`) → Chọn `dot1q` (`encapsulation dot1q`) → Bật Trunk (`mode trunk`)**."
  },
  {
    "id": "BANK-360",
    "rawId": 360,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Which of the following provide inter-switch VLAN communication? (Choose two.)",
    "options": [
      {
        "key": "a",
        "text": "VTP"
      },
      {
        "key": "b",
        "text": "802.3Z"
      },
      {
        "key": "c",
        "text": "ISL"
      },
      {
        "key": "d",
        "text": "802.1Q"
      }
    ],
    "correctKeys": [
      "c",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Hỏi giao thức đóng gói đường Trunk (Trunking protocol) → luôn chốt cặp đôi **802.1Q & ISL**. Đừng để chữ 'Trunk' trong VTP đánh lừa!"
  },
  {
    "id": "BANK-361",
    "rawId": 361,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "To configure the VLAN trunking protocol to communicate VLAN information between two switches, what two requirements must be met?",
    "options": [
      {
        "key": "a",
        "text": "All ports on both the switches must be set as access ports."
      },
      {
        "key": "b",
        "text": "One of the two switches must be configured as a VTP server."
      },
      {
        "key": "c",
        "text": "Each end of the trunk link must be set to the IEEE 802.1e encapsulation."
      },
      {
        "key": "d",
        "text": "A router must be used to forward VTP traffic between VLANs."
      },
      {
        "key": "e",
        "text": "A rollover cable is required to connect the two switches together."
      },
      {
        "key": "f",
        "text": "The VTP management domain name of both switches must be set the same."
      }
    ],
    "correctKeys": [
      "b",
      "f"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Bộ điều kiện VTP sống còn: **Cùng Domain Name + Có ít nhất 1 VTP Server + Nối nhau bằng đường Trunk (802.1Q/ISL)**. Cảnh giác bẫy chữ `802.1e`!"
  },
  {
    "id": "BANK-362",
    "rawId": 362,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Which of the following are benefits of VLANs? (Choose three.)",
    "options": [
      {
        "key": "a",
        "text": "They allow logical grouping of users by function."
      },
      {
        "key": "b",
        "text": "They can enhance network security."
      },
      {
        "key": "c",
        "text": "They increase the number of broadcast domains while decreasing the size of the broadcast domains."
      },
      {
        "key": "d",
        "text": "They increase the size of broadcast domains while decreasing the number of collision domains."
      },
      {
        "key": "e",
        "text": "They simplify switch administration."
      },
      {
        "key": "f",
        "text": "They increase the size of collision domains."
      }
    ],
    "correctKeys": [
      "a",
      "b",
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: 3 lợi ích vàng của VLAN: **Gom nhóm logic theo phòng ban + Tăng bảo mật (Security) + Tăng SỐ LƯỢNG nhưng GIẢM KÍCH THƯỚC Broadcast domain**."
  },
  {
    "id": "BANK-363",
    "rawId": 363,
    "chapter": "3",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Which of the following modes are valid when a switch port is used as a VLAN trunk? (Choose three.)",
    "options": [
      {
        "key": "a",
        "text": "Blocking"
      },
      {
        "key": "b",
        "text": "Transparent"
      },
      {
        "key": "c",
        "text": "Desirable"
      },
      {
        "key": "d",
        "text": "On"
      },
      {
        "key": "e",
        "text": "Auto"
      },
      {
        "key": "f",
        "text": "Learning"
      }
    ],
    "correctKeys": [
      "c",
      "d",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-364",
    "rawId": 364,
    "chapter": "4",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "4.3. DNS",
    "prompt": "Which type of record in DNS Server relating to mail service?",
    "options": [
      {
        "key": "a",
        "text": "MX"
      },
      {
        "key": "b",
        "text": "CNAME"
      },
      {
        "key": "c",
        "text": "AAA"
      },
      {
        "key": "d",
        "text": "A"
      },
      {
        "key": "e",
        "text": "PTR"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "HTTP 80 / HTTPS 443; #Fragment không gửi lên Server; 4xx lỗi Client, 5xx lỗi Server; FTP 21/20 (Passive mặc định), FTPS 21/990, SFTP TCP 22, TFTP UDP 69. Mẹo liên quan: **M**X = **M**ail e**X**change → Thấy máy chủ Mail là chọn ngay **MX**."
  },
  {
    "id": "BANK-365",
    "rawId": 365,
    "chapter": "4",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "4.3. DNS",
    "prompt": "Which type of record in DNS Server relating to an authoritative name server?",
    "options": [
      {
        "key": "a",
        "text": "CNAME"
      },
      {
        "key": "b",
        "text": "AAAA"
      },
      {
        "key": "c",
        "text": "A"
      },
      {
        "key": "d",
        "text": "PTR"
      },
      {
        "key": "e",
        "text": "NS"
      }
    ],
    "correctKeys": [
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "HTTP 80 / HTTPS 443; #Fragment không gửi lên Server; 4xx lỗi Client, 5xx lỗi Server; FTP 21/20 (Passive mặc định), FTPS 21/990, SFTP TCP 22, TFTP UDP 69. Mẹo liên quan: Authoritative **N**ame **S**erver → viết tắt thẳng ra chính là bản ghi **`NS`**!"
  },
  {
    "id": "BANK-366",
    "rawId": 366,
    "chapter": "4",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "4.4. WEB (HTTP / HTTPS)",
    "prompt": "The HTTP GET message is used ....",
    "options": [
      {
        "key": "a",
        "text": "to request an HTML page from a web server"
      },
      {
        "key": "b",
        "text": "to upload content to a web server from a web client"
      },
      {
        "key": "c",
        "text": "to send error information from a web server to a web client"
      },
      {
        "key": "d",
        "text": "to retrieve client email from an email server using TCP port 110"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "SMTP (25/587/465) gửi thư hỏi DNS MX; POP3 (110/995) tải về xóa server; IMAP (143/993) giữ server đồng bộ nhiều thiết bị; SPF+DKIM+DMARC chống giả mạo. Mẹo liên quan: GET = \"Lấy về\" → Request an HTML page from a web server."
  },
  {
    "id": "BANK-367",
    "rawId": 367,
    "chapter": "4",
    "source": "bank",
    "lang": "en",
    "type": "multi",
    "topic": "4.4. WEB (HTTP / HTTPS)",
    "prompt": "Which two type of methods in HTTP?",
    "options": [
      {
        "key": "a",
        "text": "PUSH"
      },
      {
        "key": "b",
        "text": "POST"
      },
      {
        "key": "c",
        "text": "EXIT"
      },
      {
        "key": "d",
        "text": "PUT"
      },
      {
        "key": "e",
        "text": "INPUT"
      }
    ],
    "correctKeys": [
      "b",
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "SMTP (25/587/465) gửi thư hỏi DNS MX; POP3 (110/995) tải về xóa server; IMAP (143/993) giữ server đồng bộ nhiều thiết bị; SPF+DKIM+DMARC chống giả mạo. Mẹo liên quan: Nhớ bộ phương thức HTTP hay gặp nhất: **GET, POST, PUT, DELETE, HEAD, OPTIONS**."
  },
  {
    "id": "BANK-368",
    "rawId": 368,
    "chapter": "4",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "4.3. DNS",
    "prompt": "DNS MX record is used to contain information of.....",
    "options": [
      {
        "key": "a",
        "text": "an authoritative name server"
      },
      {
        "key": "b",
        "text": "the domain name mapped to mail exchange servers"
      },
      {
        "key": "c",
        "text": "the IP address for an FQDN entry"
      },
      {
        "key": "d",
        "text": "the IP address of an authoritative name server"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "HTTP 80 / HTTPS 443; #Fragment không gửi lên Server; 4xx lỗi Client, 5xx lỗi Server; FTP 21/20 (Passive mặc định), FTPS 21/990, SFTP TCP 22, TFTP UDP 69. Mẹo liên quan: **M**X = **M**ail e**X**change → tìm ngay cụm **`mail exchange servers`**."
  },
  {
    "id": "BANK-369",
    "rawId": 369,
    "chapter": "4",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "4.4. WEB (HTTP / HTTPS)",
    "prompt": "Which type of protocol use to secure access web content hosted by a web server.",
    "options": [
      {
        "key": "a",
        "text": "HTTP"
      },
      {
        "key": "b",
        "text": "TCP"
      },
      {
        "key": "c",
        "text": "SSL"
      },
      {
        "key": "d",
        "text": "WEBSITE"
      },
      {
        "key": "e",
        "text": "HTTPS"
      }
    ],
    "correctKeys": [
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "SMTP (25/587/465) gửi thư hỏi DNS MX; POP3 (110/995) tải về xóa server; IMAP (143/993) giữ server đồng bộ nhiều thiết bị; SPF+DKIM+DMARC chống giả mạo. Mẹo liên quan: Thấy \"secure access web content\" → chọn ngay **HTTPS** (còn câu kế tiếp 370 hỏi số cổng của nó → **443**)."
  },
  {
    "id": "BANK-370",
    "rawId": 370,
    "chapter": "4",
    "source": "bank",
    "lang": "en",
    "type": "single",
    "topic": "4.4. WEB (HTTP / HTTPS)",
    "prompt": "A client want to securely access web content hosted by a web server. What number will be used as the destination port number in the\nsending packet?",
    "options": [
      {
        "key": "a",
        "text": "8080"
      },
      {
        "key": "b",
        "text": "443"
      },
      {
        "key": "c",
        "text": "25"
      },
      {
        "key": "d",
        "text": "80"
      },
      {
        "key": "e",
        "text": "110"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "SMTP (25/587/465) gửi thư hỏi DNS MX; POP3 (110/995) tải về xóa server; IMAP (143/993) giữ server đồng bộ nhiều thiết bị; SPF+DKIM+DMARC chống giả mạo. Mẹo liên quan: Secure web (HTTPS) = cổng **443**; Web thường (HTTP) = **80**; Email gửi (SMTP) = **25**; Email nhận (POP3) = **110**."
  },
  {
    "id": "BANK-371",
    "rawId": 371,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.4. Địa chỉ IPv6",
    "prompt": "Kích thước của Ipv6 header là?",
    "options": [
      {
        "key": "a",
        "text": "20-40bytes"
      },
      {
        "key": "b",
        "text": "32bytes"
      },
      {
        "key": "c",
        "text": "40bytes"
      },
      {
        "key": "d",
        "text": "60bytes"
      },
      {
        "key": "e",
        "text": "20bytes"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Nhớ cặp kích thước Header: IPv4 = 20–60 bytes (gấp 2 lần cho IPv6 cố định) → IPv6 Header = đúng 40 bytes!"
  },
  {
    "id": "BANK-372",
    "rawId": 372,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.4. Địa chỉ IPv6",
    "prompt": "Kích thước của địa chỉ Ipv6 là?",
    "options": [
      {
        "key": "a",
        "text": "64bits"
      },
      {
        "key": "b",
        "text": "32bits"
      },
      {
        "key": "c",
        "text": "28bits"
      },
      {
        "key": "d",
        "text": "128bits"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Độ dài địa chỉ kinh điển: IPv4 = 32 bits | MAC = 48 bits | IPv6 = 128 bits."
  },
  {
    "id": "BANK-373",
    "rawId": 373,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.2. Phân lớp IPv4, IP Private/Public & NAT",
    "prompt": "Kích thước của địa chỉ Ipv4 là?",
    "options": [
      {
        "key": "a",
        "text": "32bits"
      },
      {
        "key": "b",
        "text": "28bits"
      },
      {
        "key": "c",
        "text": "128bits"
      },
      {
        "key": "d",
        "text": "64bits"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Dùng công thức Bước nhảy = 2ʰ (hoặc 256 − Mask), Network = IP AND Mask (Casio BASE-N), Broadcast = Net + Bước nhảy − 1, Host dùng được = 2ʰ − 2. Mẹo liên quan: IPv4 có 4 octet, mỗi octet 8 bit → 4 × 8 = 32 bits!"
  },
  {
    "id": "BANK-374",
    "rawId": 374,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.3. Quyền NTFS, Copy/Move & Tính quyền hiệu lực",
    "prompt": "Thư mục C:\\DATA có quyền NTFS là read & execute được copy sang D:\\SAVE - có quyền NTFS là write. Hỏi thư mục DATA có quyền NTFS gì\nsau khi copy xong?",
    "options": [
      {
        "key": "a",
        "text": "read & execute"
      },
      {
        "key": "b",
        "text": "full controll"
      },
      {
        "key": "c",
        "text": "read, write, và execute"
      },
      {
        "key": "d",
        "text": "wirte"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "GPO áp dụng theo LSDOU (Local → Site → Domain → OU): áp SAU ghi đè TRƯỚC; Enforced thắng Block Inheritance; Container Users/Computers không link được GPO. Mẹo liên quan: Copy (cùng hay khác ổ) = **lấy quyền ĐÍCH** (`D:\\SAVE` = `write`). Cẩn thận đề gõ chữ `wirte`!"
  },
  {
    "id": "BANK-375",
    "rawId": 375,
    "chapter": "5",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "5.3. Quyền NTFS, Copy/Move & Tính quyền hiệu lực",
    "prompt": "Thư mục D:\\DATA có quyền NTFS là read & execute được di chuyển sang D:\\SAVE - có quyền NTFS là write. Hỏi thư mục DATA có quyền\nNTFS gì sau khi di chuyển xong?",
    "options": [
      {
        "key": "a",
        "text": "wirte"
      },
      {
        "key": "b",
        "text": "read & execute"
      },
      {
        "key": "c",
        "text": "read, write, và execute"
      },
      {
        "key": "d",
        "text": "full controll"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "GPO áp dụng theo LSDOU (Local → Site → Domain → OU): áp SAU ghi đè TRƯỚC; Enforced thắng Block Inheritance; Container Users/Computers không link được GPO."
  },
  {
    "id": "BANK-376",
    "rawId": 376,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.4. Địa chỉ IPv6",
    "prompt": "Kích thước của Ipv6 header là?",
    "options": [
      {
        "key": "a",
        "text": "48 bytes"
      },
      {
        "key": "b",
        "text": "60 bytes"
      },
      {
        "key": "c",
        "text": "20-60 bytes"
      },
      {
        "key": "d",
        "text": "20 bytes"
      },
      {
        "key": "e",
        "text": "40 bytes"
      }
    ],
    "correctKeys": [
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Nhớ cặp kích thước Header: IPv4 = 20–60 bytes (gấp 2 lần cho IPv6 cố định) → IPv6 Header = đúng 40 bytes!"
  },
  {
    "id": "BANK-377",
    "rawId": 377,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "multi",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Một miền quảng bá (broadcast domain) tương ứng với những khái niệm nào sau đây?",
    "options": [
      {
        "key": "a",
        "text": "Collision Domain"
      },
      {
        "key": "b",
        "text": "AD"
      },
      {
        "key": "c",
        "text": "Logical network/subnet"
      },
      {
        "key": "d",
        "text": "VTP domain"
      },
      {
        "key": "e",
        "text": "VLAN"
      }
    ],
    "correctKeys": [
      "c",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s). Mẹo liên quan: Khắc cốt ghi tâm công thức 3 trong 1: **1 Broadcast Domain = 1 VLAN = 1 Subnet (Logical network)**."
  },
  {
    "id": "BANK-378",
    "rawId": 378,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "1.5. Giao thức TCP, UDP, ICMP & Công cụ chẩn đoán mạng",
    "prompt": "Kỹ thuật three-way handshake được sử dụng để làm gì?",
    "options": [
      {
        "key": "a",
        "text": "Thiết lập kênh truyền trong các ứng dụng sử dụng giao thức UDP ở tầng Transport"
      },
      {
        "key": "b",
        "text": "Thiết lập kết nối với Firewall"
      },
      {
        "key": "c",
        "text": "Thiết lập kênh truyền trong các ứng dụng sử dụng giao thức IP ở tầng Network"
      },
      {
        "key": "d",
        "text": "Thiết lập kênh truyền trong các ứng dụng sử dụng giao thức TCP ở tầng Transport"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "TCP hướng kết nối (header 20B, tin cậy) vs UDP phi kết nối (header 8B, nhanh); qua Router thì IP giữ nguyên, MAC đổi từng chặng (cổng ra → cổng vào)! Mẹo liên quan: Three-way handshake (SYN → SYN-ACK → ACK) = độc quyền của **TCP** ở **tầng Transport**!"
  },
  {
    "id": "BANK-379",
    "rawId": 379,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Cho một máy tính có IP là 192.168.100.175 và Subnet Mask = 255.255.255.192. Xác định địa chỉ mạng của IP trên?",
    "options": [
      {
        "key": "a",
        "text": "192.168.100.0/24"
      },
      {
        "key": "b",
        "text": "192.168.100.0/26"
      },
      {
        "key": "c",
        "text": "192.168.100.128/26"
      },
      {
        "key": "d",
        "text": "192.168.100.192/26"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Mask .192 = /26 chia 4 phần siêu dễ nhớ: 0 | 64 | 128 | 192. Số 175 nằm giữa 128 và 192 → chốt ngay .128/26!"
  },
  {
    "id": "BANK-380",
    "rawId": 380,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Xác định dãy địa chỉ IP cùng mạng với máy tính có IP là 172.16.31.240/23?",
    "options": [
      {
        "key": "a",
        "text": "172.16.31.0/23 – 172.16.31.255/23"
      },
      {
        "key": "b",
        "text": "172.16.30.0/23 – 172.16.31.255/23"
      },
      {
        "key": "c",
        "text": "172.16.30.1/23 – 172.16.31.254/23"
      },
      {
        "key": "d",
        "text": "172.16.31.1/23 – 172.16.31.254/23"
      }
    ],
    "correctKeys": [
      "c"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Mẹo /23: Network ID luôn có Octet 3 là SỐ CHẴN, Broadcast có Octet 3 là SỐ LẺ liền sau (.30.0 → .31.255). Bỏ đầu .0 và cuối .255 → .30.1 – .31.254!"
  },
  {
    "id": "BANK-381",
    "rawId": 381,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "multi",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Những địa chỉ IP nào sau đây cùng mạng với máy tính có IP là 10.10.38.213/27?",
    "options": [
      {
        "key": "a",
        "text": "10.10.38.222/27"
      },
      {
        "key": "b",
        "text": "10.10.38.193/27"
      },
      {
        "key": "c",
        "text": "10.10.38.223/27"
      },
      {
        "key": "d",
        "text": "10.10.38.240/27"
      },
      {
        "key": "e",
        "text": "10.10.38.192/27"
      },
      {
        "key": "f",
        "text": "10.10.38.199/27"
      }
    ],
    "correctKeys": [
      "a",
      "b",
      "f"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: /27 nhảy 32 → 213 kẹp giữa 192 và 224 → bỏ 192 (Net) và 223 (BC), chỉ nhặt các số từ 193 đến 222!"
  },
  {
    "id": "BANK-382",
    "rawId": 382,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.2. Phân lớp IPv4, IP Private/Public & NAT",
    "prompt": "Địa chỉ IP nào sau đây không dùng để đặt được cho máy tính?",
    "options": [
      {
        "key": "a",
        "text": "10.0.0.0/8"
      },
      {
        "key": "b",
        "text": "192.168.200.10/24"
      },
      {
        "key": "c",
        "text": "10.10.10.0/16"
      },
      {
        "key": "d",
        "text": "172.16.10.0/16"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Dùng công thức Bước nhảy = 2ʰ (hoặc 256 − Mask), Network = IP AND Mask (Casio BASE-N), Broadcast = Net + Bước nhảy − 1, Host dùng được = 2ʰ − 2. Mẹo liên quan: Đừng thấy đuôi .0 là vội kết luận Network ID! Phải kiểm tra toàn bộ số bit Host theo /prefix: với /16 phải là .0.0 mới là Network ID, với /8 phải là .0.0.0!"
  },
  {
    "id": "BANK-383",
    "rawId": 383,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "multi",
    "topic": "2.2. Phân lớp IPv4, IP Private/Public & NAT",
    "prompt": "Các địa chỉ IP nào sau đây là IP public?",
    "options": [
      {
        "key": "a",
        "text": "11.1.1.1"
      },
      {
        "key": "b",
        "text": "192.168.254.250"
      },
      {
        "key": "c",
        "text": "193.168.1.1"
      },
      {
        "key": "d",
        "text": "10.10.10.10"
      },
      {
        "key": "e",
        "text": "172.31.3.4"
      },
      {
        "key": "f",
        "text": "172.32.5.8"
      }
    ],
    "correctKeys": [
      "a",
      "c",
      "f"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Dùng công thức Bước nhảy = 2ʰ (hoặc 256 − Mask), Network = IP AND Mask (Casio BASE-N), Broadcast = Net + Bước nhảy − 1, Host dùng được = 2ʰ − 2. Mẹo liên quan: Soi cực kỹ các số sát biên: 11 (≠10), 172.32 (>31) và 193.168 (≠192.168) — bộ 3 'bẫy cận biên' kinh điển của đề IP Public!"
  },
  {
    "id": "BANK-384",
    "rawId": 384,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Giao thức nào sau đây được dùng để đóng gói trên đường trunk?",
    "options": [
      {
        "key": "a",
        "text": "802.1X"
      },
      {
        "key": "b",
        "text": "802.11ax"
      },
      {
        "key": "c",
        "text": "802.11D"
      },
      {
        "key": "d",
        "text": "802.1Q"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-385",
    "rawId": 385,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Giao thức nào dùng để chống lặp vòng (switching loop) trên Switch?",
    "options": [
      {
        "key": "a",
        "text": "NTP"
      },
      {
        "key": "b",
        "text": "STP"
      },
      {
        "key": "c",
        "text": "VLAN"
      },
      {
        "key": "d",
        "text": "VTP"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW. Mẹo liên quan: STP = Switch Loop (Layer 2); Split Horizon / TTL = Routing Loop (Layer 3); VTP = Đồng bộ VLAN. Đọc kỹ chữ 'switching loop' để không chọn nhầm 'routing loop'!"
  },
  {
    "id": "BANK-386",
    "rawId": 386,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "multi",
    "topic": "3.4. STP (Spanning Tree Protocol)",
    "prompt": "Trong giao thức STP, Switch bầu chọn Root Switch (Root Bridge) dựa vào các tham số nào?",
    "options": [
      {
        "key": "a",
        "text": "VLAN"
      },
      {
        "key": "b",
        "text": "Speed"
      },
      {
        "key": "c",
        "text": "Priority"
      },
      {
        "key": "d",
        "text": "Path cost"
      },
      {
        "key": "e",
        "text": "MAC"
      }
    ],
    "correctKeys": [
      "c",
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Cùng prefix chọn AD nhỏ nhất (C=0, S=1, EIGRP=90, OSPF=110, RIP=120); khác prefix luôn chọn Longest Prefix Match (/X dài nhất)! RIP max 15 hop, OSPF Cost = RefBW/BW."
  },
  {
    "id": "BANK-387",
    "rawId": 387,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Đặc điểm nào sau đây là của giao thức định tuyến loại Distance vector?",
    "options": [
      {
        "key": "a",
        "text": "Router định thời gửi toàn bộ bảng định tuyến của nó trao đổi với router láng giềng"
      },
      {
        "key": "b",
        "text": "Router chạy thuật toán tìm đường đi ngắn nhất để tìm đến các mạng đích"
      },
      {
        "key": "c",
        "text": "Router chỉ cập nhật định tuyến khi có sự thay đổi trong mạng xảy ra"
      },
      {
        "key": "d",
        "text": "Router tran đổi RSA với các router láng giềng"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Nhớ từ khóa nhận diện **Distance Vector**: *'Định thời (định kỳ) + gửi TOÀN BỘ bảng định tuyến + cho router láng giềng'*."
  },
  {
    "id": "BANK-388",
    "rawId": 388,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Trong một giao thức định tuyến, khi có nhiều đường đi đến một mạng đích, router sẽ quyết định chọn đường đi như thế nào?",
    "options": [
      {
        "key": "a",
        "text": "Đường đi có giá trị AD lớn nhất"
      },
      {
        "key": "b",
        "text": "Đường đi có giá trị metric nhỏ nhất"
      },
      {
        "key": "c",
        "text": "Đường đi có giá trị metric lớn nhất"
      },
      {
        "key": "d",
        "text": "Đường đi có giá trị AD nhỏ nhất"
      }
    ],
    "correctKeys": [
      "b"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing. Mẹo liên quan: Phân biệt thần tốc: **KHÁC giao thức** → chọn **AD nhỏ nhất**; **CÙNG 1 giao thức** → chọn **Metric nhỏ nhất**!"
  },
  {
    "id": "BANK-389",
    "rawId": 389,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Loại đường đi nào mặc định có mặt trên router khi chưa cấu hình định tuyến?",
    "options": [
      {
        "key": "a",
        "text": "Directly connected"
      },
      {
        "key": "b",
        "text": "Static route"
      },
      {
        "key": "c",
        "text": "Dynamic route"
      },
      {
        "key": "d",
        "text": "Default route"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing."
  },
  {
    "id": "BANK-390",
    "rawId": 390,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.2. Định tuyến (Static, Dynamic, AD, Metric, RIP, IGRP, OSPF)",
    "prompt": "Giá trị AD theo mặc định của giao thức nào sau đây là nhỏ nhất?",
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
        "text": "Static route"
      },
      {
        "key": "e",
        "text": "Connected"
      }
    ],
    "correctKeys": [
      "e"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Mỗi VLAN là 1 miền Broadcast riêng; cổng Trunk gắn tag 802.1Q (trừ Native VLAN); VTP mặc định Server; ROAS dùng subinterface dot1Q, MLS bật ip routing."
  },
  {
    "id": "BANK-391",
    "rawId": 391,
    "chapter": "4",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "4.2. DHCP",
    "prompt": "Thứ tự các gói tin khi DHCP client trao đổi với DHCP server là?",
    "options": [
      {
        "key": "a",
        "text": "DHCPDISCOVER, DHCPOFFER, DHCPREQUEST, DHCPACK"
      },
      {
        "key": "b",
        "text": "DHCPREQUEST, DHCPOFFER, DHCPDISCOVER, DHCPACK"
      },
      {
        "key": "c",
        "text": "DHCPREQUEST, DHCPDISCOVER, DHCPOFFER, DHCPACK"
      },
      {
        "key": "d",
        "text": "DHCPDISCOVER, DHCPACK, DHCPOFFER, DHCPREQUEST"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "DNS dùng UDP 53 (truy vấn thường) & TCP 53 (Zone Transfer); Đệ quy (Client↔Resolver) vs Lặp; A(v4), AAAA(v6), PTR(ngược), CNAME(bí danh), MX(mail, số nhỏ trước). Mẹo liên quan: Nhớ tên cô bé hoạt hình **D-O-R-A**: Discover → Offer → Request → Ack."
  },
  {
    "id": "BANK-392",
    "rawId": 392,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "multi",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Những địa chỉ nào sau đây có thể đặt được cho máy tính thuộc mạng 192.168.20.19/28?",
    "options": [
      {
        "key": "a",
        "text": "192.168.20.16"
      },
      {
        "key": "b",
        "text": "192.168.20.29"
      },
      {
        "key": "c",
        "text": "192.168.20.17"
      },
      {
        "key": "d",
        "text": "192.168.20.31"
      },
      {
        "key": "e",
        "text": "192.168.20.0"
      }
    ],
    "correctKeys": [
      "a",
      "b"
    ],
    "images": [],
    "warningNote": "Key Moodle: `192.168.20.29` và `192.168.20.16` *(Đúng kỹ thuật là **`.29` và `.17`**, vì `.16` là Network ID!)*.",
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: /28 nhảy 16 → 19 nằm trong [16..31] → bỏ đầu (.16) và cuối (.31), dải máy tính là .17–.30 → chọn .17 và .29!"
  },
  {
    "id": "BANK-393",
    "rawId": 393,
    "chapter": "1",
    "source": "bank",
    "lang": "vi",
    "type": "multi",
    "topic": "1.6. ARP & Vận chuyển gói tin (Địa chỉ IP / MAC qua từng chặng)",
    "prompt": "Cho sơ đồ mạng. Xác định các địa chỉ đích (MAC, IP) mà Host A sử dụng để gửi dữ liệu đến Host C?",
    "options": [
      {
        "key": "a",
        "text": "the MAC address of Switch 1"
      },
      {
        "key": "b",
        "text": "the MAC address of the router's E0 interface"
      },
      {
        "key": "c",
        "text": "the IP address of Host C"
      },
      {
        "key": "d",
        "text": "the IP address of the router's E0 interface"
      },
      {
        "key": "e",
        "text": "the MAC address of Host C"
      },
      {
        "key": "f",
        "text": "the IP address of Switch 1"
      }
    ],
    "correctKeys": [
      "b",
      "c"
    ],
    "images": [
      "img_159.png"
    ],
    "warningNote": null,
    "hint": "Gợi ý hướng tư duy: Gặp mọi bài \"Host A gửi sang Host đích khác mạng qua Switch và cổng X của Router\" → chọn ngay cặp: **IP của Host đích (Host C)** + **MAC cổng X của Router (`E0`)**!"
  },
  {
    "id": "BANK-394",
    "rawId": 394,
    "chapter": "3",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "3.3. VLAN, Trunk (802.1Q / ISL), VTP & Inter-VLAN Routing",
    "prompt": "Cho sơ đồ mạng. Có bao nhiêu broadcast domain tồn tại trong sơ đồ trên?",
    "options": [
      {
        "key": "a",
        "text": "6"
      },
      {
        "key": "b",
        "text": "4"
      },
      {
        "key": "c",
        "text": "2"
      },
      {
        "key": "d",
        "text": "3"
      },
      {
        "key": "e",
        "text": "1"
      },
      {
        "key": "f",
        "text": "5"
      }
    ],
    "correctKeys": [
      "d"
    ],
    "images": [
      "img_690.png"
    ],
    "warningNote": null,
    "hint": "STP (802.1D) bầu Root/RP/DP theo nguyên tắc NHỎ HƠN THẮNG (Cost → BID → Port ID); 5 trạng thái STP (30–50s) vs 3 trạng thái RSTP (<1s)."
  },
  {
    "id": "BANK-395",
    "rawId": 395,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "single",
    "topic": "2.3. Subnetting (FLSM), VLSM & Xác định dải mạng / host",
    "prompt": "Người quản trị muốn gán địa chỉ IP tĩnh cho một Server trên mạng. Với thông tin như sau: địa chỉ mạng được dùng là 172.16.20.24/29, router\nđược gán địa chỉ đầu tiên của mạng, Sale Server được gán địa chỉ IP cuối cùng. Các thông số nào sau đây sẽ được cài đặt vào máy Sale\nServer?",
    "options": [
      {
        "key": "a",
        "text": "IP address: 172.16.20.30 Subnet Mask: 255.255.255.248 Default Gateway: 172.16.20.25"
      },
      {
        "key": "b",
        "text": "IP address: 172.16.20.254 Subnet Mask: 255.255.255.0 4 Default Gateway: 172.16.20.1"
      },
      {
        "key": "c",
        "text": "IP address: 172.16.20.14 Subnet Mask: 255.255.255.248 Default Gateway: 172.16.20.9"
      },
      {
        "key": "d",
        "text": "IP address: 172.16.20.30 Subnet Mask: 255.255.255.240 Default Gateway: 172.16.20.17"
      },
      {
        "key": "e",
        "text": "IP address: 172.16.20.30 Subnet Mask: 255.255.255.240 Default Gateway: 172.16.20.25"
      }
    ],
    "correctKeys": [
      "a"
    ],
    "images": [],
    "warningNote": null,
    "hint": "Với VLSM xếp Lớn → Nhỏ, Network ID phải chia hết cho kích thước khối; IPv6 dài 128 bit (8 nhóm), chỉ bỏ 0 đầu và dùng :: đúng 1 lần. Mẹo liên quan: Kiểm tra nhanh 3 bước: /29 → .248 (loại b, d, e); Gateway = 24 + 1 = .25; Server = 24 + 8 - 2 = .30 → chọn a trong 4 giây!"
  },
  {
    "id": "BANK-396",
    "rawId": 396,
    "chapter": "2",
    "source": "bank",
    "lang": "vi",
    "type": "multi",
    "topic": "2.4. Địa chỉ IPv6",
    "prompt": "Cho địa chỉ Ipv6 fd15:0db8:0000:0000:0700:0003:400F:572B Các câu nào sau đây là cách rút gọn đúng cho địa chỉ trên?",
    "options": [
      {
        "key": "a",
        "text": "fd15:db8::700:3:400F:572B"
      },
      {
        "key": "b",
        "text": "fd15:db8:0::700:3:4F:527B"
      },
      {
        "key": "c",
        "text": "fd15:0db8::7:3:4F:527B"
      },
      {
        "key": "d",
        "text": "fd15::db8::700:3:400F:527B"
      },
      {
        "key": "e",
        "text": "fd15:db8:0:0:700:3:400F:527B"
      }
    ],
    "correctKeys": [
      "a",
      "e"
    ],
    "images": [],
    "warningNote": "Key Moodle chọn thêm cả `fd15:db8:0:0:700:3:400F:527B` dù nhóm cuối bị gõ nhầm `527B` thay vì `572B`)*.",
    "hint": "Gợi ý hướng tư duy: Mẹo soi IPv6 5 giây: (1) Loại ngay câu dùng `::` 2 lần (d); (2) Loại ngay câu xóa số 0 ở giữa/cuối như `400F→4F` hay `0700→7` (b, c) → còn chuẩn nhất là a (và nhớ e nếu Moodle yêu cầu chọn 2)!"
  }
];
