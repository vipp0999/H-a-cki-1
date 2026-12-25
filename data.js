/* ==========================================================================
   Ngân Hàng 116 Câu Hỏi Ôn Tập Cuối Học Kỳ I — Hóa Học 12
   Trường THPT Bạch Đằng — Năm học 2026–2027
   ========================================================================== */

window.EXAM_SECTIONS = [
  {
    id: 'ch123-mcq',
    chapter: 'Chương I + II + III',
    title: 'Chương I + II + III — Trắc nghiệm nhiều lựa chọn',
    shortTitle: 'Chương I–III (TN)',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm nhiều lựa chọn',
    weight: '20%',
    desc: 'Ester – Lipid, Carbohydrate, Hợp chất chứa Nitrogen (Amine, Amino acid, Peptide, Protein).',
    suggestedMinutes: 25
  },
  {
    id: 'ch4-p1',
    chapter: 'Chương IV: Polymer',
    title: 'Chương IV — Phần I: Trắc nghiệm nhiều lựa chọn',
    shortTitle: 'Chương IV — Phần I',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm nhiều lựa chọn',
    weight: 'Trọng tâm',
    desc: 'Đại cương polymer, chất dẻo, vật liệu composite, tơ, cao su và keo dán.',
    suggestedMinutes: 18
  },
  {
    id: 'ch4-p2',
    chapter: 'Chương IV: Polymer',
    title: 'Chương IV — Phần II: Trắc nghiệm Đúng / Sai',
    shortTitle: 'Chương IV — Phần II',
    type: 'tf',
    typeLabel: 'Trắc nghiệm Đúng / Sai',
    weight: 'Trọng tâm',
    desc: '5 câu hỏi gồm 20 nhận định về vật liệu polymer, tơ, cao su, hộp bã mía, tơ capron.',
    suggestedMinutes: 15
  },
  {
    id: 'ch4-p3',
    chapter: 'Chương IV: Polymer',
    title: 'Chương IV — Phần III: Trả lời ngắn',
    shortTitle: 'Chương IV — Phần III',
    type: 'short',
    typeLabel: 'Trả lời ngắn / Tính toán',
    weight: 'Trọng tâm',
    desc: '10 câu đếm số chất, nhận định tái chế nhựa và bài tập tính hiệu suất, hệ số polymer hóa.',
    suggestedMinutes: 25
  },
  {
    id: 'ch5-p1',
    chapter: 'Chương V: Pin điện & Điện phân',
    title: 'Chương V — Phần I: Trắc nghiệm nhiều lựa chọn',
    shortTitle: 'Chương V — Phần I',
    type: 'mcq',
    typeLabel: 'Trắc nghiệm nhiều lựa chọn',
    weight: 'Trọng tâm',
    desc: '30 câu lý thuyết & vận dụng về thế điện cực, pin Galvani, acquy và quá trình điện phân.',
    suggestedMinutes: 25
  },
  {
    id: 'ch5-p2',
    chapter: 'Chương V: Pin điện & Điện phân',
    title: 'Chương V — Phần II: Trắc nghiệm Đúng / Sai',
    shortTitle: 'Chương V — Phần II',
    type: 'tf',
    typeLabel: 'Trắc nghiệm Đúng / Sai',
    weight: 'Trọng tâm',
    desc: '10 câu hỏi (40 ý) về dãy điện hóa, sơ đồ pin Galvani, điện phân dung dịch & sản xuất Al.',
    suggestedMinutes: 25
  },
  {
    id: 'ch5-p3',
    chapter: 'Chương V: Pin điện & Điện phân',
    title: 'Chương V — Phần III: Trả lời ngắn',
    shortTitle: 'Chương V — Phần III',
    type: 'short',
    typeLabel: 'Trả lời ngắn / Tính toán',
    weight: 'Trọng tâm',
    desc: '10 câu đếm cặp oxi hóa-khử, pH dung dịch sau điện phân và tính sức điện động chuẩn của pin.',
    suggestedMinutes: 20
  }
];

window.QUESTIONS = [
  // =========================================================================
  // CHƯƠNG I + II + III — TRẮC NGHIỆM NHIỀU LỰA CHỌN (31 câu)
  // =========================================================================
  {
    id: 'c123_1',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 1 (Tr.1)',
    type: 'mcq',
    prompt: 'Cho dãy các chất sau đây: CH<sub>3</sub>COOH; C<sub>2</sub>H<sub>5</sub>OH; CH<sub>3</sub>COOCH=CH<sub>2</sub>; CH<sub>3</sub>COOCH<sub>3</sub>; CH<sub>2</sub>=CHCOOCH<sub>3</sub>; HCOOCH<sub>3</sub>; CH<sub>3</sub>CHO. Số ester trong các chất trên là',
    options: ['3.', '4.', '7.', '5.'],
    answer: 1,
    paperAnswer: 'B',
    paperStatus: 'ok',
    explanation: 'Có 4 ester là: CH<sub>3</sub>COOCH=CH<sub>2</sub>, CH<sub>3</sub>COOCH<sub>3</sub>, CH<sub>2</sub>=CHCOOCH<sub>3</sub> và HCOOCH<sub>3</sub>.'
  },
  {
    id: 'c123_2',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 2 (Tr.1)',
    type: 'mcq',
    prompt: 'Trong công nghiệp thực phẩm, để tạo hương dứa cho bánh kẹo người ta dùng ester X có công thức cấu tạo CH<sub>3</sub>CH<sub>2</sub>COOC<sub>2</sub>H<sub>5</sub>. Tên gọi của X là',
    options: ['methyl propionate.', 'ethyl propionate.', 'methyl acetate.', 'propyl acetate.'],
    answer: 1,
    paperAnswer: 'B',
    paperStatus: 'ok',
    explanation: 'Gốc alcohol là –C<sub>2</sub>H<sub>5</sub> (ethyl), gốc acid là CH<sub>3</sub>CH<sub>2</sub>COO– (propionate) ⇒ ethyl propionate.'
  },
  {
    id: 'c123_3',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 3 (Tr.1)',
    type: 'mcq',
    prompt: 'Thủy phân ester X trong dung dịch NaOH, thu được CH<sub>3</sub>COONa và C<sub>2</sub>H<sub>5</sub>OH. Công thức cấu tạo của X là',
    options: ['C<sub>2</sub>H<sub>5</sub>COOC<sub>2</sub>H<sub>5</sub>.', 'CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>.', 'CH<sub>3</sub>COOCH<sub>3</sub>.', 'C<sub>2</sub>H<sub>5</sub>COOCH<sub>3</sub>.'],
    answer: 1,
    paperAnswer: 'B',
    paperStatus: 'ok',
    explanation: 'CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + NaOH → CH<sub>3</sub>COONa + C<sub>2</sub>H<sub>5</sub>OH.'
  },
  {
    id: 'c123_4',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 4 (Tr.1)',
    type: 'mcq',
    prompt: 'Công thức nào sau đây có thể là công thức của chất béo?',
    options: ['C<sub>15</sub>H<sub>31</sub>COOCH<sub>3</sub>.', '(C<sub>17</sub>H<sub>33</sub>COO)<sub>2</sub>C<sub>2</sub>H<sub>4</sub>.', 'CH<sub>3</sub>COOCH<sub>2</sub>C<sub>6</sub>H<sub>5</sub>.', '(C<sub>17</sub>H<sub>35</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>.'],
    answer: 3,
    paperAnswer: 'D',
    paperStatus: 'ok',
    explanation: 'Chất béo là triester của glycerol (C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub>) với các acid béo ⇒ (C<sub>17</sub>H<sub>35</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> (tristearin).'
  },
  {
    id: 'c123_5',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 5 (Tr.1)',
    type: 'mcq',
    prompt: 'Thủy phân hoàn toàn chất béo trong dung dịch NaOH luôn thu được',
    options: ['glycerol.', 'ethyl alcohol.', 'benzyl alcohol.', 'ethylene glycol.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Xà phòng hóa mọi chất béo (triglyceride) luôn thu được muối của acid béo và glycerol C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub>.'
  },
  {
    id: 'c123_6',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 6 (Tr.1)',
    type: 'mcq',
    prompt: 'Chất X có công thức phân tử C<sub>3</sub>H<sub>6</sub>O<sub>2</sub>, là ester của ethanoic acid. Công thức cấu tạo thu gọn của X là',
    options: ['CH<sub>3</sub>COOCH<sub>3</sub>.', 'HO–C<sub>2</sub>H<sub>4</sub>–CHO.', 'HCOOC<sub>2</sub>H<sub>5</sub>.', 'C<sub>2</sub>H<sub>5</sub>COOH.'],
    answer: 0,
    paperAnswer: 'C (Lệch!)',
    paperStatus: 'mismatch',
    explanation: 'Ethanoic acid là CH<sub>3</sub>COOH (acetic acid) ⇒ ester C<sub>3</sub>H<sub>6</sub>O<sub>2</sub> của nó phải là CH<sub>3</sub>COOCH<sub>3</sub> (methyl acetate). Còn HCOOC<sub>2</sub>H<sub>5</sub> là ester của methanoic acid (formic acid).'
  },
  {
    id: 'c123_7',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 7 (Tr.1)',
    type: 'mcq',
    prompt: 'Để tẩy vết dầu, mỡ bám trên quần áo, sử dụng chất nào sau đây là phù hợp nhất?',
    options: ['Nước cất.', 'Dung dịch sodium hydroxide.', 'Dung dịch nước Javel.', 'Dung dịch xà phòng.'],
    answer: 3,
    paperAnswer: 'D',
    paperStatus: 'ok',
    explanation: 'Xà phòng có đầu ưa nước và đuôi kị nước giúp nhũ hóa, kéo vết dầu mỡ tách khỏi sợi vải và không làm hỏng vải như NaOH hay Javel.'
  },
  {
    id: 'c123_8',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 8 (Tr.1)',
    type: 'mcq',
    prompt: 'Carbohydrate nào sau đây thuộc loại disaccharide?',
    options: ['Tinh bột.', 'Cellulose.', 'Saccharose.', 'Glucose.'],
    answer: 2,
    paperAnswer: 'C',
    paperStatus: 'ok',
    explanation: 'Saccharose (C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>) và maltose là disaccharide. Glucose là monosaccharide; tinh bột và cellulose là polysaccharide.'
  },
  {
    id: 'c123_9',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 9 (Tr.1)',
    type: 'mcq',
    prompt: 'Dãy gồm các chất đều bị thủy phân trong dung dịch H<sub>2</sub>SO<sub>4</sub> loãng, đun nóng là',
    options: ['glucose, tinh bột và cellulose.', 'fructose, saccharose và tinh bột.', 'saccharose, tinh bột và cellulose.', 'glucose, saccharose và fructose.'],
    answer: 2,
    paperAnswer: 'C',
    paperStatus: 'ok',
    explanation: 'Glucose và fructose là monosaccharide nên không bị thủy phân. Disaccharide (saccharose) và polysaccharide (tinh bột, cellulose) đều bị thủy phân.'
  },
  {
    id: 'c123_10',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 10 (Tr.1)',
    type: 'mcq',
    prompt: 'Fructose là một loại monosaccharide có nhiều trong mật ong, có vị ngọt đậm. Công thức phân tử của fructose là',
    options: ['(C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub>.', 'C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>.', 'C<sub>5</sub>H<sub>10</sub>O<sub>5</sub>.', 'C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>.'],
    answer: 1,
    paperAnswer: 'B',
    paperStatus: 'ok',
    explanation: 'Fructose là đồng phân của glucose, cùng công thức phân tử C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>.'
  },
  {
    id: 'c123_11a',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 11a (Tr.1)',
    type: 'mcq',
    prompt: 'Cặp chất nào sau đây <b>không</b> phải là đồng phân của nhau?',
    options: ['Maltose và saccharose.', 'Tinh bột và cellulose.', 'Fructose và glucose.', 'Methyl formate và acetic acid.'],
    answer: 1,
    paperAnswer: 'B',
    paperStatus: 'ok',
    explanation: 'Tinh bột và cellulose đều viết là (C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub> nhưng có hệ số polymer hóa n khác nhau rất lớn nên không phải đồng phân.'
  },
  {
    id: 'c123_11b',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 11b (Tr.1)',
    type: 'mcq',
    prompt: 'Chất X có màu trắng, dạng sợi, không mùi vị, không tan trong nước, là thành phần chính tạo nên màng tế bào thực vật. Chất X là',
    options: ['glucose.', 'tinh bột.', 'cellulose.', 'saccharose.'],
    answer: 2,
    paperAnswer: 'C',
    paperStatus: 'ok',
    explanation: 'Cellulose là chất rắn dạng sợi, màu trắng, không tan trong nước, cấu tạo nên thành tế bào thực vật.'
  },
  {
    id: 'c123_12',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 12 (Tr.1)',
    type: 'mcq',
    prompt: 'Bệnh nhân phải tiếp đường (tiêm hoặc truyền dung dịch đường vào tĩnh mạch), dung dịch đường đó là',
    options: ['glucose.', 'tinh bột.', 'saccharose.', 'fructose.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Dung dịch glucose 5% được dùng để truyền tĩnh mạch bổ sung năng lượng trực tiếp cho người bệnh.'
  },
  {
    id: 'c123_13',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 13 (Tr.1)',
    type: 'mcq',
    prompt: 'Glucose (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>) phản ứng được với chất nào tạo thành dung dịch có màu xanh thẫm?',
    options: ['Cu(OH)<sub>2</sub> (t° thường).', 'AgNO<sub>3</sub>/NH<sub>3</sub> (t°).', 'Nước bromine.', 'Cu(OH)<sub>2</sub>/NaOH, t°.'],
    answer: 0,
    paperAnswer: 'D (Lệch!)',
    paperStatus: 'mismatch',
    explanation: 'Ở nhiệt độ thường, nhiều nhóm –OH liền kề trong glucose hòa tan Cu(OH)<sub>2</sub> tạo dung dịch phức đồng màu xanh lam/xanh thẫm. Còn đun nóng với Cu(OH)<sub>2</sub>/NaOH tạo kết tủa đỏ gạch Cu<sub>2</sub>O.'
  },
  {
    id: 'c123_14',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 14 (Tr.1)',
    type: 'mcq',
    prompt: 'X là chất kết tinh, không màu, dễ tan trong nước, có vị ngọt hơn đường mía, có nhiều trong quả ngọt như dứa, xoài... Đặc biệt trong mật ong có tới 40% X làm cho mật ong có vị ngọt sắc. X là',
    options: ['tinh bột.', 'glucose.', 'fructose.', 'saccharose.'],
    answer: 2,
    paperAnswer: 'C',
    paperStatus: 'ok',
    explanation: 'Fructose chiếm khoảng 40% trong mật ong và có độ ngọt lớn hơn saccharose (đường mía) và glucose.'
  },
  {
    id: 'c123_15',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 15 (Tr.1)',
    type: 'mcq',
    prompt: 'Fructose <b>không</b> tác dụng với chất hoặc dung dịch nào sau đây?',
    options: ['Cu(OH)<sub>2</sub>/NaOH, t°.', 'Cu(OH)<sub>2</sub>.', 'dung dịch AgNO<sub>3</sub>/NH<sub>3</sub>, t°.', 'dung dịch Br<sub>2</sub>.'],
    answer: 3,
    paperAnswer: 'D',
    paperStatus: 'ok',
    explanation: 'Fructose có nhóm ketone nên không làm mất màu nước bromine (dùng nước Br<sub>2</sub> để phân biệt glucose và fructose).'
  },
  {
    id: 'c123_16',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 16 (Tr.1)',
    type: 'mcq',
    prompt: 'Chọn phát biểu <b>sai</b>?',
    options: [
      'Phân biệt glucose và saccharose bằng phản ứng tráng gương.',
      'Phân biệt hồ tinh bột và cellulose bằng I<sub>2</sub>.',
      'Phân biệt saccharose và glycerol bằng Cu(OH)<sub>2</sub>.',
      'Phân biệt fructose và saccharose bằng phản ứng tráng gương.'
    ],
    answer: 2,
    paperAnswer: 'C',
    paperStatus: 'ok',
    explanation: 'Cả saccharose và glycerol đều có nhiều nhóm –OH kề nhau nên đều hòa tan Cu(OH)<sub>2</sub> ở t° thường tạo dung dịch xanh lam ⇒ không phân biệt được bằng Cu(OH)<sub>2</sub>.'
  },
  {
    id: 'c123_17',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 17 (Tr.1–2)',
    type: 'mcq',
    prompt: 'Khi thay thế nguyên tử H trong phân tử NH<sub>3</sub> bằng gốc hydrocarbon ta thu được',
    options: ['carbohydrate.', 'lipid.', 'ester.', 'amine.'],
    answer: 3,
    paperAnswer: 'D',
    paperStatus: 'ok',
    explanation: 'Định nghĩa amine: dẫn xuất của ammonia khi thay thế 1, 2 hoặc 3 nguyên tử H trong NH<sub>3</sub> bằng gốc hydrocarbon.'
  },
  {
    id: 'c123_18',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 18 (Tr.2)',
    type: 'mcq',
    prompt: 'Chất nào sau đây thuộc loại amine bậc một?',
    options: ['CH<sub>3</sub>NH<sub>2</sub>.', '(CH<sub>3</sub>)<sub>3</sub>N.', 'CH<sub>3</sub>NHCH<sub>3</sub>.', 'CH<sub>3</sub>CH<sub>2</sub>NHCH<sub>3</sub>.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Amine bậc một có dạng R–NH<sub>2</sub> ⇒ CH<sub>3</sub>NH<sub>2</sub> (methylamine).'
  },
  {
    id: 'c123_19',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 19 (Tr.2)',
    type: 'mcq',
    prompt: 'Aniline phản ứng với dung dịch X tạo kết tủa trắng. Chất X là',
    options: ['Br<sub>2</sub>.', 'HCl.', 'NaCl.', 'NaOH.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + 3Br<sub>2</sub> → C<sub>6</sub>H<sub>2</sub>Br<sub>3</sub>NH<sub>2</sub>↓ (2,4,6-tribromoaniline, kết tủa trắng) + 3HBr.'
  },
  {
    id: 'c123_20',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 20 (Tr.2)',
    type: 'mcq',
    prompt: 'Dung dịch methylamine trong nước làm',
    options: ['phenolphthalein hóa xanh.', 'quỳ tím không đổi màu.', 'phenolphthalein không đổi màu.', 'quỳ tím hóa xanh.'],
    answer: 3,
    paperAnswer: 'D',
    paperStatus: 'ok',
    explanation: 'Methylamine (CH<sub>3</sub>NH<sub>2</sub>) là alkylamine có tính base mạnh hơn NH<sub>3</sub> ⇒ làm quỳ tím hóa xanh (phenolphthalein hóa hồng).'
  },
  {
    id: 'c123_21',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 21 (Tr.2)',
    type: 'mcq',
    prompt: 'Ethylamine <b>không</b> có tính chất nào sau đây?',
    options: ['Tác dụng với dung dịch HCl.', 'Tác dụng với dung dịch FeCl<sub>3</sub>.', 'Làm đổi màu quỳ tím ẩm.', 'Tác dụng với CaCO<sub>3</sub>.'],
    answer: 3,
    paperAnswer: 'D',
    paperStatus: 'ok',
    explanation: 'Ethylamine có tính base nên tác dụng với HCl, FeCl<sub>3</sub> (tạo Fe(OH)<sub>3</sub>↓) và làm xanh quỳ tím ẩm, nhưng không tác dụng với muối CaCO<sub>3</sub>.'
  },
  {
    id: 'c123_22',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 22 (Tr.2)',
    type: 'mcq',
    prompt: 'Hợp chất nào dưới đây thuộc loại amino acid?',
    options: ['CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>.', 'C<sub>2</sub>H<sub>5</sub>NH<sub>2</sub>.', 'H<sub>2</sub>NCH<sub>2</sub>COOH.', 'HCOONH<sub>4</sub>.'],
    answer: 2,
    paperAnswer: 'C',
    paperStatus: 'ok',
    explanation: 'H<sub>2</sub>NCH<sub>2</sub>COOH (glycine) chứa đồng thời nhóm amino (–NH<sub>2</sub>) và nhóm carboxyl (–COOH).'
  },
  {
    id: 'c123_23',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 23 (Tr.2)',
    type: 'mcq',
    prompt: 'Aminoacetic acid (H<sub>2</sub>NCH<sub>2</sub>COOH) tác dụng được với dung dịch:',
    options: ['NaOH.', 'Na<sub>2</sub>SO<sub>4</sub>.', 'Cu.', 'Pb.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Glycine có nhóm –COOH nên tác dụng với dung dịch base như NaOH tạo H<sub>2</sub>NCH<sub>2</sub>COONa + H<sub>2</sub>O.'
  },
  {
    id: 'c123_24',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 24 (Tr.2)',
    type: 'mcq',
    prompt: 'Các đơn vị nào sau đây liên kết qua liên kết peptide (–CO–NH–) để tạo thành peptide hoặc protein?',
    options: ['α-amino acid.', 'glucose.', 'β-amino acid.', 'amino acid.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Peptide và protein được cấu tạo từ các đơn vị α-amino acid nối với nhau qua liên kết peptide –CO–NH–.'
  },
  {
    id: 'c123_25',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 25 (Tr.2)',
    type: 'mcq',
    prompt: 'Chất nào sau đây là tripeptide?',
    options: ['Gly–Gly.', 'Gly–Ala.', 'Ala–Ala–Gly.', 'Ala–Gly.'],
    answer: 2,
    paperAnswer: 'C',
    paperStatus: 'ok',
    explanation: 'Ala–Ala–Gly gồm 3 gốc α-amino acid liên kết với nhau nên là tripeptide.'
  },
  {
    id: 'c123_26',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 26 (Tr.2)',
    type: 'mcq',
    prompt: 'Để chứng minh amino acid có tính chất lưỡng tính, có thể dùng phản ứng của chất này lần lượt với:',
    options: [
      'Dung dịch Na<sub>2</sub>SO<sub>4</sub> và dung dịch HCl.',
      'Dung dịch KOH và dung dịch CuO.',
      'Dung dịch KOH và dung dịch HCl.',
      'Dung dịch NaOH và dung dịch NH<sub>3</sub>.'
    ],
    answer: 2,
    paperAnswer: 'C',
    paperStatus: 'ok',
    explanation: 'Chứng minh tính lưỡng tính bằng cách cho phản ứng với cả base mạnh (KOH) và acid mạnh (HCl).'
  },
  {
    id: 'c123_27',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 27 (Tr.2)',
    type: 'mcq',
    prompt: 'Trong một phản ứng của amino acid, nhóm –COOH ở phân tử này phản ứng với nhóm –NH<sub>2</sub> của phân tử khác (tạo polymer và giải phóng H<sub>2</sub>O) gọi là phản ứng nào?',
    options: ['trùng hợp.', 'trùng ngưng.', 'thủy phân.', 'trung hòa.'],
    answer: 1,
    paperAnswer: 'B',
    paperStatus: 'ok',
    explanation: 'Phản ứng kết hợp nhiều phân tử nhỏ có nhóm chức phản ứng với nhau (–COOH và –NH<sub>2</sub>) kèm giải phóng H<sub>2</sub>O là phản ứng trùng ngưng.'
  },
  {
    id: 'c123_28',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 28 (Tr.2)',
    type: 'mcq',
    prompt: 'Protein là hợp chất cao phân tử được hình thành từ một hay nhiều chuỗi nào sau đây?',
    options: ['polyester.', 'polyamide.', 'polypeptide.', 'polyalcohol.'],
    answer: 2,
    paperAnswer: 'C',
    paperStatus: 'ok',
    explanation: 'Protein được tạo thành từ một hay nhiều chuỗi polypeptide.'
  },
  {
    id: 'c123_29',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 29 (Tr.2)',
    type: 'mcq',
    prompt: 'Thủy phân hoàn toàn Gly–Gly bằng dung dịch HCl dư, sản phẩm cuối cùng thu được là',
    options: [
      'H<sub>2</sub>N–CH<sub>2</sub>–COONa.',
      'H<sub>2</sub>N–CH<sub>2</sub>–COOH.',
      'ClH<sub>3</sub>N–CH(CH<sub>3</sub>)–COOH.',
      'ClH<sub>3</sub>N–CH<sub>2</sub>–COOH.'
    ],
    answer: 3,
    paperAnswer: 'D',
    paperStatus: 'ok',
    explanation: 'Gly–Gly + H<sub>2</sub>O + 2HCl → 2 ClH<sub>3</sub>N–CH<sub>2</sub>–COOH.'
  },
  {
    id: 'c123_30',
    sectionId: 'ch123-mcq',
    paperLabel: 'Câu 30 (Tr.2)',
    type: 'mcq',
    prompt: 'Chất nào sau đây phản ứng với Cu(OH)<sub>2</sub>/NaOH tạo dung dịch màu tím?',
    options: ['Albumin.', 'Glucose.', 'Glycine alanine (Gly–Ala).', 'Acetic acid.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Phản ứng màu biuret (tạo dung dịch màu tím với Cu(OH)<sub>2</sub>/OH<sup>−</sup>) xảy ra với protein (albumin) và peptide từ tripeptide trở lên. Gly–Ala là dipeptide nên không có phản ứng màu biuret.'
  },

  // =========================================================================
  // CHƯƠNG IV: POLYMER — PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN (20 câu)
  // =========================================================================
  {
    id: 'c4_p1_1',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 1 (Tr.2)',
    type: 'mcq',
    prompt: 'Chất nào dưới đây <b>không</b> phải là polymer?',
    options: ['Lipid.', 'Tinh bột.', 'Cellulose.', 'Protein.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Lipid (chất béo) có phân tử khối nhỏ, không cấu tạo từ nhiều mắt xích lặp lại nên không phải là polymer.'
  },
  {
    id: 'c4_p1_2',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 2 (Tr.2)',
    type: 'mcq',
    prompt: 'Loại nhựa nào sau đây <b>không</b> phải nhựa nhiệt dẻo và không thể tái chế?',
    options: ['Nhựa PE.', 'Nhựa PPF.', 'Nhựa PP.', 'Nhựa PS.'],
    answer: 1,
    paperAnswer: 'B',
    paperStatus: 'ok',
    explanation: 'Nhựa PPF (poly(phenol-formaldehyde)) là nhựa nhiệt rắn, có cấu trúc mạng không gian sau khi đóng rắn nên không nóng chảy và không thể tái chế.'
  },
  {
    id: 'c4_p1_3',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 3 (Tr.2)',
    type: 'mcq',
    prompt: 'Chất nào sau đây trùng hợp tạo PVC?',
    options: ['CH<sub>2</sub>=CHCl.', 'CH<sub>2</sub>=CH<sub>2</sub>.', 'CHCl=CHCl.', 'CH≡CH.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Trùng hợp vinyl chloride (CH<sub>2</sub>=CHCl) tạo poly(vinyl chloride) (PVC).'
  },
  {
    id: 'c4_p1_4',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 4 (Tr.2)',
    type: 'mcq',
    prompt: 'Polymer nào sau đây được dùng để chế tạo chất dẻo?',
    options: ['Polybuta-1,3-diene.', 'Poly(phenol-formaldehyde).', 'Polyisoprene.', 'Poly(urea-formaldehyde).'],
    answer: 1,
    paperAnswer: 'A → B (đã sửa đỏ)',
    paperStatus: 'fixed',
    explanation: 'Poly(phenol-formaldehyde) (PPF) là chất dẻo nhiệt rắn. Polybuta-1,3-diene và polyisoprene dùng làm cao su; poly(urea-formaldehyde) dùng làm keo dán.'
  },
  {
    id: 'c4_p1_5',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 5 (Tr.2)',
    type: 'mcq',
    prompt: 'Loại polymer nào sau đây được điều chế bằng phản ứng trùng ngưng?',
    options: ['PVC.', 'Cao su buna.', 'PS.', 'Nylon-6,6.'],
    answer: 3,
    paperAnswer: 'D',
    paperStatus: 'ok',
    explanation: 'Nylon-6,6 được điều chế bằng phản ứng trùng ngưng giữa hexamethylenediamine và adipic acid. PVC, cao su buna và PS đều từ trùng hợp.'
  },
  {
    id: 'c4_p1_6',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 6 (Tr.2)',
    type: 'mcq',
    prompt: 'Vật liệu cốt của vật liệu composite có thể là',
    options: ['sợi thủy tinh.', 'Polyester.', 'nhựa PPF.', 'nhựa PVC.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Vật liệu cốt trong composite thường ở dạng sợi (sợi thủy tinh, sợi carbon) hoặc dạng hạt (bột đá, bột gỗ). Nhựa polyester, PPF, PVC là vật liệu nền.'
  },
  {
    id: 'c4_p1_7',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 7 (Tr.2)',
    type: 'mcq',
    prompt: 'Loại tơ nào sau đây có thành phần chính là protein?',
    options: ['Tơ tằm và sợi bông.', 'Tơ tằm và tơ visco.', 'Len và sợi bông.', 'Tơ tằm và len.'],
    answer: 3,
    paperAnswer: 'D',
    paperStatus: 'ok',
    explanation: 'Tơ tằm và len (lông cừu) có nguồn gốc động vật, thành phần chính là protein. Sợi bông và tơ visco có nguồn gốc cellulose.'
  },
  {
    id: 'c4_p1_8',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 8 (Tr.2)',
    type: 'mcq',
    prompt: 'Trong số các loại tơ sau: tơ tằm, tơ visco, tơ cellulose acetate, tơ capron, len, tơ nylon-6,6. Những tơ thuộc loại polymer nhân tạo (bán tổng hợp) là',
    options: ['tơ nylon-6,6 và tơ capron.', 'tơ visco và tơ cellulose acetate.', 'tơ tằm và len.', 'tơ visco và tơ nylon-6,6.'],
    answer: 1,
    paperAnswer: 'B',
    paperStatus: 'ok',
    explanation: 'Tơ visco và tơ cellulose acetate được chế biến hóa học từ cellulose thiên nhiên nên thuộc loại polymer nhân tạo (bán tổng hợp).'
  },
  {
    id: 'c4_p1_9',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 9 (Tr.2)',
    type: 'mcq',
    prompt: 'Cao su buna có công thức cấu tạo thu gọn là',
    options: [
      '(–CH<sub>2</sub>–CH=CH–CH<sub>2</sub>–)<sub>n</sub>.',
      '(–CH<sub>2</sub>–CHCl–)<sub>n</sub>.',
      '(–CH<sub>2</sub>–CH<sub>2</sub>–)<sub>n</sub>.',
      '(–CH<sub>2</sub>–CH(CN)–)<sub>n</sub>.'
    ],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Cao su buna là polybuta-1,3-diene: (–CH<sub>2</sub>–CH=CH–CH<sub>2</sub>–)<sub>n</sub>.'
  },
  {
    id: 'c4_p1_10',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 10 (Tr.2–3)',
    type: 'mcq',
    prompt: 'Cao su buna-S (hay còn gọi là cao su SBR) là loại cao su tổng hợp được sử dụng rất phổ biến, ước tính 50% lốp xe được làm từ SBR. Thực hiện phản ứng trùng hợp các chất nào dưới đây thu được sản phẩm là cao su buna-S?',
    options: [
      'CH<sub>2</sub>=CH–CH=CH<sub>2</sub> và C<sub>6</sub>H<sub>5</sub>CH=CH<sub>2</sub>.',
      'CH<sub>2</sub>=CH–CH=CH<sub>2</sub> và sulfur.',
      'CH<sub>2</sub>=CH–CH=CH<sub>2</sub> và CH<sub>2</sub>=CHCl.',
      'CH<sub>2</sub>=CH–CH=CH<sub>2</sub> và CH<sub>2</sub>=CHCN.'
    ],
    answer: 0,
    paperAnswer: 'B → A (đã sửa đỏ)',
    paperStatus: 'fixed',
    explanation: 'Chữ "S" trong buna-S là viết tắt của <b>Styrene</b> (C<sub>6</sub>H<sub>5</sub>CH=CH<sub>2</sub>), không phải Sulfur! Đồng trùng hợp buta-1,3-diene với styrene tạo cao su buna-S.'
  },
  {
    id: 'c4_p1_11',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 11 (Tr.3)',
    type: 'mcq',
    prompt: 'Chất nào sau đây <b>không</b> dùng để làm keo dán?',
    options: ['Keo epoxy.', 'Nhựa vá săm.', 'Poly(urea-formaldehyde).', 'Poly(hexamethylene adipamide).'],
    answer: 3,
    paperAnswer: 'C → D (đã sửa đỏ)',
    paperStatus: 'fixed',
    explanation: 'Poly(hexamethylene adipamide) chính là tơ nylon-6,6 (dùng sản xuất tơ sợi). Ba chất còn lại đều là keo dán.'
  },
  {
    id: 'c4_p1_12',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 12 (Tr.3)',
    type: 'mcq',
    prompt: 'Quá trình lưu hóa cao su thuộc loại phản ứng',
    options: ['cắt mạch polymer.', 'tăng mạch polymer.', 'giữ nguyên mạch polymer.', 'phân hủy polymer.'],
    answer: 1,
    paperAnswer: 'B',
    paperStatus: 'ok',
    explanation: 'Lưu hóa cao su tạo cầu nối disulfide –S–S– nối các mạch cao su lại thành mạng không gian ⇒ phản ứng tăng mạch polymer.'
  },
  {
    id: 'c4_p1_13',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 13 (Tr.3)',
    type: 'mcq',
    prompt: 'Polybuta-1,3-diene phản ứng với bromine thu được polymer chứa các mắt xích nào sau đây?',
    options: [
      '–CHBr–CH<sub>2</sub>=CH<sub>2</sub>–CHBr–.',
      '–CH<sub>2</sub>–CHBr–CHBr–CH<sub>2</sub>–.',
      '–CH<sub>2</sub>–CH<sub>2</sub>–CHBr–CH<sub>2</sub>–.',
      '–CH<sub>2</sub>–CHBr–CH<sub>2</sub>–CHBr–.'
    ],
    answer: 1,
    paperAnswer: 'D → B (đã sửa đỏ)',
    paperStatus: 'fixed',
    explanation: 'Mắt xích polybuta-1,3-diene là –CH<sub>2</sub>–CH=CH–CH<sub>2</sub>–. Khi cộng Br<sub>2</sub> vào nối đôi C=C thu được –CH<sub>2</sub>–CHBr–CHBr–CH<sub>2</sub>–.'
  },
  {
    id: 'c4_p1_14',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 14 (Tr.3)',
    type: 'mcq',
    prompt: 'Phản ứng nào sau đây <b>không</b> thuộc loại phản ứng cắt mạch polymer?',
    options: [
      'Thủy phân nylon-6,6 trong môi trường acid, đun nóng.',
      'Nhiệt phân polystyrene.',
      'Thủy phân cellulose bằng xúc tác enzyme.',
      'Thủy phân poly(vinyl acetate) trong dung dịch NaOH, đun nóng.'
    ],
    answer: 3,
    paperAnswer: 'D',
    paperStatus: 'ok',
    explanation: 'Thủy phân poly(vinyl acetate) trong NaOH chỉ cắt nhóm ester nhánh tạo poly(vinyl alcohol) (PVA), mạch chính carbon được giữ nguyên ⇒ phản ứng giữ nguyên mạch polymer.'
  },
  {
    id: 'c4_p1_15',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 15 (Tr.3)',
    type: 'mcq',
    prompt: 'Cho các chất sau:<br>(1) CH<sub>3</sub>CH(NH<sub>2</sub>)COOH &nbsp;&nbsp; (2) CH<sub>2</sub>=CH<sub>2</sub><br>(3) HOCH<sub>2</sub>COOH &nbsp;&nbsp; (4) HCHO và C<sub>6</sub>H<sub>5</sub>OH<br>(5) HOCH<sub>2</sub>CH<sub>2</sub>OH và <i>p</i>-C<sub>6</sub>H<sub>4</sub>(COOH)<sub>2</sub> &nbsp;&nbsp; (6) H<sub>2</sub>N[CH<sub>2</sub>]<sub>6</sub>NH<sub>2</sub> và HOOC[CH<sub>2</sub>]<sub>4</sub>COOH<br>Các chất hoặc cặp chất có thể tham gia phản ứng trùng ngưng là',
    options: ['(1), (3), (4), (5), (6).', '(1), (6).', '(1), (3), (5), (6).', '(1), (2), (3), (4), (5), (6).'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Tất cả trừ (2) CH<sub>2</sub>=CH<sub>2</sub> (chỉ tham gia trùng hợp) đều có tối thiểu 2 nhóm chức có khả năng phản ứng trùng ngưng.'
  },
  {
    id: 'c4_p1_16',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 16 (Tr.3)',
    type: 'mcq',
    prompt: 'Phát biểu nào sau đây là <b>đúng</b>?',
    options: [
      'Tơ visco, tơ cellulose acetate đều thuộc loại tơ tổng hợp.',
      'Tơ nylon-6,6 được điều chế từ hexamethylenediamine và acetic acid.',
      'Polyethylene và poly(vinyl chloride) là sản phẩm của phản ứng trùng ngưng.',
      'Sợi bông, tơ tằm thuộc loại polymer thiên nhiên.'
    ],
    answer: 3,
    paperAnswer: 'D',
    paperStatus: 'ok',
    explanation: 'A sai (là tơ bán tổng hợp); B sai (adipic acid, không phải acetic acid); C sai (trùng hợp). D đúng.'
  },
  {
    id: 'c4_p1_17',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 17 (Tr.3)',
    type: 'mcq',
    prompt: 'LDPE là một chất dẻo dễ tạo màng, có tính dai bền nên được sử dụng làm túi nylon, màng bọc, bao gói thực phẩm. LDPE được tổng hợp từ monomer nào sau đây?',
    options: ['CH<sub>2</sub>=CH<sub>2</sub>.', 'CH<sub>2</sub>=CH(CH<sub>3</sub>).', 'CH<sub>2</sub>=CHC<sub>6</sub>H<sub>5</sub>.', 'CH<sub>2</sub>=CHCl.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'LDPE là Low-Density Polyethylene (polyethylene tỉ trọng thấp), tổng hợp từ ethylene CH<sub>2</sub>=CH<sub>2</sub>.'
  },
  {
    id: 'c4_p1_18',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 18 (Tr.3)',
    type: 'mcq',
    prompt: 'Cho dãy các chất: CH<sub>2</sub>=CHCl, CH<sub>2</sub>=CH<sub>2</sub>, CH<sub>2</sub>=CH–CH=CH<sub>2</sub>, H<sub>2</sub>NCH<sub>2</sub>COOH. Số chất trong dãy có khả năng tham gia phản ứng trùng hợp là',
    options: ['1.', '4.', '3.', '2.'],
    answer: 2,
    paperAnswer: 'C',
    paperStatus: 'ok',
    explanation: 'Có 3 chất chứa liên kết bội tham gia trùng hợp là CH<sub>2</sub>=CHCl, CH<sub>2</sub>=CH<sub>2</sub> và CH<sub>2</sub>=CH–CH=CH<sub>2</sub>. H<sub>2</sub>NCH<sub>2</sub>COOH tham gia trùng ngưng.'
  },
  {
    id: 'c4_p1_19',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 19 (Tr.3)',
    type: 'mcq',
    diagram: 'boat',
    prompt: 'Sợi thủy tinh nhẹ, độ cứng và độ uốn kéo tốt, độ bền cơ học cao, cách điện tốt, bền với môi trường. Làm vật liệu chế tạo các bộ phận trong thiết bị hàng không (giá để hành lí, vách ngăn, thùng chứa, ống dẫn), đóng tàu, thuyền,... Sợi thủy tinh thuộc loại vật liệu nào sau đây?',
    options: ['Composite cốt hạt.', 'Composite cốt sợi.', 'Tơ.', 'Cao su thiên nhiên.'],
    answer: 1,
    paperAnswer: 'B',
    paperStatus: 'ok',
    explanation: 'Vật liệu composite gia cường bằng sợi thủy tinh thuộc loại vật liệu composite cốt sợi.'
  },
  {
    id: 'c4_p1_20',
    sectionId: 'ch4-p1',
    paperLabel: 'Ch.IV P.I - Câu 20 (Tr.3)',
    type: 'mcq',
    prompt: 'Công ty The Goodyear Tire & Rubber là một trong những công ty lốp xe lớn nhất thế giới khởi lập năm 1898. Tên công ty được đặt theo tên của nhà tiên phong Charles Goodyear, người khám phá ra phương pháp kết hợp giữa nguyên tố S (sulfur) với cao su để tạo ra một loại cao su có cấu trúc dạng mạch không gian, làm tăng cao tính bền cơ học, khả năng chịu được sự ma sát, va chạm. Loại cao su này có tên là',
    options: ['cao su buna-S.', 'cao su buna-N.', 'cao su buna.', 'cao su lưu hóa.'],
    answer: 3,
    paperAnswer: 'A → D (đã sửa đỏ)',
    paperStatus: 'fixed',
    explanation: 'Trộn cao su với lưu huỳnh (S) đun nóng tạo cấu trúc mạng không gian gọi là quá trình lưu hóa cao su, sản phẩm là <b>cao su lưu hóa</b>.'
  },

  // =========================================================================
  // CHƯƠNG IV: POLYMER — PHẦN II: TRẮC NGHIỆM ĐÚNG / SAI (5 câu)
  // =========================================================================
  {
    id: 'c4_p2_1',
    sectionId: 'ch4-p2',
    paperLabel: 'Ch.IV P.II - Câu 1 (Tr.3)',
    type: 'tf',
    prompt: 'Mỗi polymer có tính chất cơ học riêng, từ đó được ứng dụng làm những vật liệu khác nhau.',
    statements: [
      { key: 'a', text: 'PE, PP có tính dẻo dùng để chế tạo cao su.', answer: false },
      { key: 'b', text: 'Polyisoprene có tính đàn hồi dùng để chế tạo cao su.', answer: true },
      { key: 'c', text: 'Capron, nylon-6,6 có thể kéo thành sợi dai, bền dùng để chế tạo tơ.', answer: true },
      { key: 'd', text: 'Poly(methyl methacrylate) không giòn, trong suốt dùng để chế tạo thủy tinh hữu cơ.', answer: true }
    ],
    paperAnswer: 'S - Đ - Đ - Đ',
    paperStatus: 'ok',
    explanation: 'a) Sai vì PE, PP dùng chế tạo <b>chất dẻo</b>, không phải cao su. b), c), d) Đúng.'
  },
  {
    id: 'c4_p2_2',
    sectionId: 'ch4-p2',
    paperLabel: 'Ch.IV P.II - Câu 2 (Tr.3)',
    type: 'tf',
    prompt: 'Cao su là vật liệu polymer có tính đàn hồi. Hãy cho biết những phát biểu sau là đúng hay sai?',
    statements: [
      { key: 'a', text: 'Cao su buna-N thuộc loại cao su thiên nhiên.', answer: false },
      { key: 'b', text: 'Trùng ngưng buta-1,3-diene với acrylonitrile có xúc tác Na được cao su buna-N.', answer: false },
      { key: 'c', text: 'Polybuta-1,3-diene được dùng để sản xuất cao su buna.', answer: true },
      { key: 'd', text: 'Cao su lưu hóa có cấu trúc mạch không gian.', answer: true }
    ],
    paperAnswer: 'S - S - Đ - (S→Đ đỏ)',
    paperStatus: 'fixed',
    explanation: 'a) Sai (cao su tổng hợp). b) Sai (phản ứng đồng <b>trùng hợp</b>, không phải trùng ngưng). c) Đúng. d) Đúng (có cầu nối –S–S– tạo mạng không gian).'
  },
  {
    id: 'c4_p2_3',
    sectionId: 'ch4-p2',
    paperLabel: 'Ch.IV P.II - Câu 3 (Tr.4)',
    type: 'tf',
    prompt: 'Polymer dùng để sản xuất tơ phải có mạch không nhánh, xếp song song, không độc, có khả năng nhuộm màu. Phân loại tơ được dựa vào nguồn gốc và quy trình chế tạo.',
    statements: [
      { key: 'a', text: 'Tơ tằm, len, bông đều là loại tơ thiên nhiên.', answer: true },
      { key: 'b', text: 'Tơ nitron (olon) được tổng hợp từ acrylonitrile.', answer: true },
      { key: 'c', text: 'Tơ visco, tơ nitron (olon) đều là tơ bán tổng hợp.', answer: false },
      { key: 'd', text: 'Tơ capron, tơ acetate đều là tơ tổng hợp.', answer: false }
    ],
    paperAnswer: 'Đ - Đ - S - S',
    paperStatus: 'ok',
    explanation: 'a), b) Đúng. c) Sai vì tơ nitron là tơ tổng hợp. d) Sai vì tơ acetate là tơ bán tổng hợp (nhân tạo).'
  },
  {
    id: 'c4_p2_4',
    sectionId: 'ch4-p2',
    paperLabel: 'Ch.IV P.II - Câu 4 (Tr.4)',
    type: 'tf',
    prompt: 'Với nhu cầu chế tạo vật liệu an toàn với môi trường, năm 2005 sản phẩm "hộp bã mía" — bao bì từ thực vật và an toàn cho sức khỏe với nhiều tính năng vượt trội so với hộp xốp đã ra đời. Đây là loại bao bì có thành phần hoàn toàn tự nhiên, phần lớn là sợi bã mía từ nhà máy đường, với khả năng chịu nhiệt rộng từ −40 đến 200 °C, bền nhiệt trong lò vi sóng, lò nướng nên an toàn với sức khỏe con người.',
    statements: [
      { key: 'a', text: 'Thành phần chính của hộp bã mía là cellulose.', answer: true },
      { key: 'b', text: 'Hộp bã mía phân hủy sinh học được nên thân thiện với môi trường.', answer: true },
      { key: 'c', text: 'Hộp xốp đựng thức ăn nhanh làm từ chất dẻo PS cũng là vật liệu dễ phân hủy sinh học.', answer: false },
      { key: 'd', text: 'Hộp bã mía có thành phần chính là polymer thiên nhiên, hộp xốp từ chất dẻo là polymer tổng hợp.', answer: true }
    ],
    paperAnswer: 'Đ - Đ - S - Đ',
    paperStatus: 'ok',
    explanation: 'a), b), d) Đúng. c) Sai vì hộp xốp PS (polystyrene) rất khó phân hủy sinh học, tồn tại hàng trăm năm trong môi trường.'
  },
  {
    id: 'c4_p2_5',
    sectionId: 'ch4-p2',
    paperLabel: 'Ch.IV P.II - Câu 5 (Tr.4)',
    type: 'tf',
    diagram: 'caprolactam',
    prompt: 'Tơ capron là loại tơ có tính dai, độ đàn hồi và độ bóng cao, ít thấm nước và được sử dụng để dệt vải may mặc. Tơ capron được tổng hợp từ caprolactam theo phương trình hóa học dưới đây:',
    statements: [
      { key: 'a', text: 'Tơ capron là tơ bán tổng hợp.', answer: false },
      { key: 'b', text: 'Trong phản ứng (1), các phân tử monomer bị mở vòng.', answer: true },
      { key: 'c', text: 'Do tơ capron và tơ nylon-6,6 đều có các nhóm –CO–NH– nên hai loại tơ này đều bền với dung dịch kiềm mạnh.', answer: false },
      { key: 'd', text: 'Do tơ capron có các nhóm –CO–NH– nên tơ capron là peptide.', answer: false }
    ],
    paperAnswer: 'S - Đ - S - S',
    paperStatus: 'ok',
    explanation: 'a) Sai (tơ tổng hợp). b) Đúng (trùng hợp mở vòng caprolactam). c) Sai (nhóm amide –CO–NH– bị thủy phân nên kém bền trong acid và kiềm mạnh). d) Sai (peptide chỉ tạo từ α-amino acid; capron thuộc polyamide từ ε-amino acid).'
  },

  // =========================================================================
  // CHƯƠNG IV: POLYMER — PHẦN III: TRẢ LỜI NGẮN (10 câu)
  // =========================================================================
  {
    id: 'c4_p3_1',
    sectionId: 'ch4-p3',
    paperLabel: 'Ch.IV P.III - Câu 1 (Tr.4)',
    type: 'short',
    prompt: 'Cho dãy gồm các nguyên liệu: (1) acid ε-aminocaproic, (2) acrylonitrile, (3) acid ω-aminoenantoic, (4) ethylene glycol và terephthalic acid, (5) hexamethylenediamine và adipic acid, (6) vinylidene chloride. Số nguyên liệu được dùng để tiến hành phản ứng <b>trùng ngưng</b> tạo thành tơ là:',
    answer: '4',
    accepted: ['4'],
    paperAnswer: '4',
    paperStatus: 'ok',
    explanation: 'Có 4 nguyên liệu trùng ngưng tạo tơ: (1) → tơ capron, (3) → tơ enang (nylon-7), (4) → tơ lapsan (PET), (5) → tơ nylon-6,6. Còn (2) và (6) là trùng hợp.'
  },
  {
    id: 'c4_p3_2',
    sectionId: 'ch4-p3',
    paperLabel: 'Ch.IV P.III - Câu 2 (Tr.4)',
    type: 'short',
    prompt: 'Cho các tơ sau: tơ cellulose acetate, tơ capron, tơ nitron, tơ nylon-7, tơ visco, tơ nylon-6,6. Có bao nhiêu tơ thuộc loại <b>tơ polyamide</b>?',
    answer: '3',
    accepted: ['3'],
    paperAnswer: '3',
    paperStatus: 'ok',
    explanation: 'Có 3 tơ polyamide (chứa nhiều nhóm –CO–NH–): tơ capron (nylon-6), tơ nylon-7 và tơ nylon-6,6.'
  },
  {
    id: 'c4_p3_3',
    sectionId: 'ch4-p3',
    paperLabel: 'Ch.IV P.III - Câu 3 (Tr.4)',
    type: 'short',
    prompt: 'Cho phản ứng trùng hợp ethylene sau: nCH<sub>2</sub>=CH<sub>2</sub> → (–CH<sub>2</sub>–CH<sub>2</sub>–)<sub>n</sub> (t°, xt, p).<br>1) Hợp chất (–CH<sub>2</sub>–CH<sub>2</sub>–)<sub>n</sub> được tạo nên từ các mắt xích –CH<sub>2</sub>–.<br>2) Tên gọi của hợp chất (–CH<sub>2</sub>–CH<sub>2</sub>–)<sub>n</sub> là polyethylene.<br>3) Hệ số n trong hợp chất (–CH<sub>2</sub>–CH<sub>2</sub>–)<sub>n</sub> gọi là hệ số polymer hóa.<br>4) Trong phân tử polyethylene thì mắt xích của nó là CH<sub>2</sub>=CH<sub>2</sub>.<br>Thứ tự các phát biểu <b>đúng</b> xếp theo chiều tăng dần là (viết liền, VD: 12):',
    answer: '23',
    accepted: ['23', '2,3', '2, 3'],
    paperAnswer: '23',
    paperStatus: 'ok',
    explanation: '(1) Sai (mắt xích là –CH<sub>2</sub>–CH<sub>2</sub>–). (2) Đúng. (3) Đúng. (4) Sai (CH<sub>2</sub>=CH<sub>2</sub> là monomer). ⇒ Đáp án: 23.'
  },
  {
    id: 'c4_p3_4',
    sectionId: 'ch4-p3',
    paperLabel: 'Ch.IV P.III - Câu 4 (Tr.4)',
    type: 'short',
    prompt: 'Cho các polymer sau: polyethylene, poly(methyl methacrylate), poly(vinyl chloride) và polyacrylonitrile. Có bao nhiêu polymer được điều chế bằng phản ứng trùng hợp?',
    answer: '4',
    accepted: ['4'],
    paperAnswer: '2 → 4 (đã sửa đỏ)',
    paperStatus: 'fixed',
    explanation: 'Cả 4 polymer đều được điều chế bằng phản ứng trùng hợp từ các monomer có liên kết đôi C=C: CH<sub>2</sub>=CH<sub>2</sub>, CH<sub>2</sub>=C(CH<sub>3</sub>)COOCH<sub>3</sub>, CH<sub>2</sub>=CHCl và CH<sub>2</sub>=CH–CN.'
  },
  {
    id: 'c4_p3_5',
    sectionId: 'ch4-p3',
    paperLabel: 'Ch.IV P.III - Câu 5 (Tr.4)',
    type: 'short',
    diagram: 'recycling',
    prompt: 'Cho các vật liệu polymer thuộc loại chất dẻo mô tả như hình dưới đây:<br>(1) Sáu polymer trên đều là polymer nhiệt dẻo.<br>(2) Trong 6 polymer trên, có 2 polymer chứa 3 nguyên tố hóa học trong phân tử.<br>(3) Để hạn chế tình trạng ô nhiễm môi trường khi sử dụng đồ nhựa, cần thực hiện một số biện pháp sau: tái chế và tái sử dụng đồ nhựa đã dùng; hạn chế các loại bao bì nhựa túi nylon; mang theo túi đựng khi đi mua sắm; sử dụng vật liệu phân hủy sinh học; phân loại rác thải tại nguồn.<br>(4) Monomer dùng để tổng hợp HDPE, PP lần lượt là CH<sub>2</sub>=CH–CH<sub>3</sub>, CH<sub>2</sub>=CH<sub>2</sub>.<br>Những nhận định <b>đúng</b> là (viết liền theo thứ tự tăng dần):',
    answer: '123',
    accepted: ['123', '1,2,3', '1, 2, 3'],
    paperAnswer: '123',
    paperStatus: 'ok',
    explanation: '(1) Đúng. (2) Đúng (PET gồm C, H, O và PVC gồm C, H, Cl; 4 loại còn lại chỉ gồm C, H). (3) Đúng. (4) Sai (ngược thứ tự: HDPE từ CH<sub>2</sub>=CH<sub>2</sub>, PP từ CH<sub>2</sub>=CH–CH<sub>3</sub>). ⇒ 123.'
  },
  {
    id: 'c4_p3_6',
    sectionId: 'ch4-p3',
    paperLabel: 'Ch.IV P.III - Câu 6 (Tr.5)',
    type: 'short',
    prompt: 'Cellulose triacetate (CTA, [C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OOCCH<sub>3</sub>)<sub>3</sub>]<sub>n</sub>) là polymer được sử dụng để sản xuất tơ sợi chống nhăn, màng cho màn hình tinh thể lỏng... Một đoạn mạch cellulose triacetate có phân tử khối là 345 600 thì chứa bao nhiêu mắt xích?',
    answer: '1200',
    accepted: ['1200'],
    paperAnswer: '1200',
    paperStatus: 'ok',
    explanation: 'M<sub>mắt xích</sub> = M(C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OOCCH<sub>3</sub>)<sub>3</sub>) = 288.<br>Số mắt xích n = 345 600 / 288 = <b>1200</b>.'
  },
  {
    id: 'c4_p3_7',
    sectionId: 'ch4-p3',
    paperLabel: 'Ch.IV P.III - Câu 7 (Tr.5)',
    type: 'short',
    prompt: 'Trong công nghiệp, PVC dùng làm chất dẻo được sản xuất từ ethylene với hiệu suất giả định cho từng bước theo sơ đồ sau:<br>C<sub>2</sub>H<sub>4</sub> <sup>85%</sup>→ C<sub>2</sub>H<sub>4</sub>Cl<sub>2</sub> <sup>68%</sup>→ CH<sub>2</sub>=CHCl <sup>79%</sup>→ PVC.<br>Cần bao nhiêu tấn ethylene để sản xuất 1 tấn PVC theo sơ đồ và hiệu suất trên? <i>(Làm tròn kết quả cuối cùng đến hàng phần trăm)</i>',
    answer: '0,98',
    accepted: ['0,98', '0.98'],
    paperAnswer: '0,98',
    paperStatus: 'ok',
    explanation: 'H<sub>toàn quá trình</sub> = 0,85 × 0,68 × 0,79 = 0,45662.<br>m(C<sub>2</sub>H<sub>4</sub>) = (1 / 62,5) × 28 / 0,45662 = 0,9811... ≈ <b>0,98 tấn</b>.'
  },
  {
    id: 'c4_p3_8',
    sectionId: 'ch4-p3',
    paperLabel: 'Ch.IV P.III - Câu 8 (Tr.5)',
    type: 'short',
    prompt: 'Thủy phân hoàn toàn 200 gam hỗn hợp tơ tằm và lông cừu thu được 31,7 gam glycine. Biết thành phần phần trăm về khối lượng của glycine trong tơ tằm và lông cừu lần lượt là 43,6% và 6,6%. Hãy tính thành phần phần trăm (%) về khối lượng tơ tằm trong hỗn hợp nói trên?',
    answer: '25',
    accepted: ['25', '25%'],
    paperAnswer: '25',
    paperStatus: 'ok',
    explanation: 'Đặt m<sub>tơ tằm</sub> = x (g) ⇒ m<sub>lông cừu</sub> = 200 − x.<br>0,436x + 0,066(200 − x) = 31,7 ⇔ 0,37x = 18,5 ⇔ x = 50 g.<br>%m<sub>tơ tằm</sub> = (50 / 200) × 100% = <b>25%</b>.'
  },
  {
    id: 'c4_p3_9',
    sectionId: 'ch4-p3',
    paperLabel: 'Ch.IV P.III - Câu 9 (Tr.5)',
    type: 'short',
    prompt: 'Một loại cao su thiên nhiên đã được lưu hóa có chứa 2,05% sulfur về khối lượng. Hỏi cứ bao nhiêu mắt xích isoprene có một cầu nối disulfur –S–S–, giả thiết rằng S đã thay thế nguyên tử H ở nhóm methylene trong mạch cao su? <i>(Làm tròn kết quả cuối cùng đến hàng đơn vị)</i>',
    answer: '45',
    accepted: ['45'],
    paperAnswer: '45',
    paperStatus: 'ok',
    explanation: 'Cứ n mắt xích C<sub>5</sub>H<sub>8</sub> tạo 1 cầu –S–S– có công thức C<sub>5n</sub>H<sub>8n−2</sub>S<sub>2</sub>.<br>%S = 64 / (68n − 2 + 64) = 0,0205 ⇒ 68n + 62 = 3121,95 ⇒ n = 44,999 ≈ <b>45</b>.'
  },
  {
    id: 'c4_p3_10',
    sectionId: 'ch4-p3',
    paperLabel: 'Ch.IV P.III - Câu 10 (Tr.5)',
    type: 'short',
    prompt: 'Để điều chế cao su buna người ta có thể thực hiện theo sơ đồ biến hóa sau:<br>C<sub>2</sub>H<sub>6</sub> <sup>H=30%</sup>→ C<sub>2</sub>H<sub>4</sub> <sup>H=80%</sup>→ C<sub>2</sub>H<sub>5</sub>OH <sup>H=50%</sup>→ CH<sub>2</sub>=CH–CH=CH<sub>2</sub> <sup>H=80%</sup>→ Cao su buna.<br>Để điều chế được 5,4 kg cao su buna theo sơ đồ trên thì cần bao nhiêu kg ethane? <i>(Làm tròn kết quả cuối cùng đến hàng phần mười)</i>',
    answer: '62,5',
    accepted: ['62,5', '62.5'],
    paperAnswer: '62,5',
    paperStatus: 'ok',
    explanation: 'Bảo toàn C: 2C<sub>2</sub>H<sub>6</sub> → 2C<sub>2</sub>H<sub>5</sub>OH → C<sub>4</sub>H<sub>6</sub> (M = 54).<br>n<sub>mắt xích</sub> = 5,4 / 54 = 0,1 kmol ⇒ n(C<sub>2</sub>H<sub>6</sub>)<sub>LT</sub> = 0,2 kmol ⇒ m<sub>LT</sub> = 6 kg.<br>H = 0,3 × 0,8 × 0,5 × 0,8 = 0,096 ⇒ m(C<sub>2</sub>H<sub>6</sub>) = 6 / 0,096 = <b>62,5 kg</b>.'
  },

  // =========================================================================
  // CHƯƠNG V: PIN ĐIỆN VÀ ĐIỆN PHÂN — PHẦN I: TRẮC NGHIỆM (30 câu)
  // =========================================================================
  {
    id: 'c5_p1_1',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 1 (Tr.5)',
    type: 'mcq',
    prompt: 'Kí hiệu cặp oxi hóa – khử ứng với quá trình khử: Fe<sup>3+</sup> + 1e ⇌ Fe<sup>2+</sup> là',
    options: ['Fe<sup>3+</sup>/Fe<sup>2+</sup>.', 'Fe<sup>2+</sup>/Fe.', 'Fe<sup>3+</sup>/Fe.', 'Fe<sup>2+</sup>/Fe<sup>3+</sup>.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Kí hiệu cặp oxi hóa – khử theo dạng Oxh/Kh ⇒ Fe<sup>3+</sup>/Fe<sup>2+</sup>.'
  },
  {
    id: 'c5_p1_2',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 2 (Tr.5)',
    type: 'mcq',
    prompt: 'Giá trị thế điện cực chuẩn của cặp oxi hóa – khử nào được quy ước bằng 0 V?',
    options: ['Na<sup>+</sup>/Na.', '2H<sup>+</sup>/H<sub>2</sub>.', 'Al<sup>3+</sup>/Al.', 'Cl<sub>2</sub>/2Cl<sup>−</sup>.'],
    answer: 1,
    paperAnswer: 'B',
    paperStatus: 'ok',
    explanation: 'Điện cực hydrogen chuẩn (2H<sup>+</sup>/H<sub>2</sub>) được quy ước có E° = 0 V.'
  },
  {
    id: 'c5_p1_3',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 3 (Tr.5)',
    type: 'mcq',
    prompt: 'Cặp oxi hóa – khử nào sau đây có giá trị thế điện cực chuẩn lớn hơn 0?',
    options: ['K<sup>+</sup>/K.', 'Li<sup>+</sup>/Li.', 'Ba<sup>2+</sup>/Ba.', 'Cu<sup>2+</sup>/Cu.'],
    answer: 3,
    paperAnswer: 'D',
    paperStatus: 'ok',
    explanation: 'Cu đứng sau H trong dãy điện hóa, có E°(Cu<sup>2+</sup>/Cu) = +0,340 V > 0.'
  },
  {
    id: 'c5_p1_4',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 4 (Tr.5)',
    type: 'mcq',
    prompt: 'Dãy kim loại sắp xếp theo tính khử <b>tăng dần</b> (từ trái sang phải) là:',
    options: ['Fe, Al, Mg.', 'Al, Mg, Fe.', 'Fe, Mg, Al.', 'Mg, Al, Fe.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Tính khử giảm dần: Mg > Al > Fe ⇒ tính khử tăng dần: Fe < Al < Mg.'
  },
  {
    id: 'c5_p1_5',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 5 (Tr.5)',
    type: 'mcq',
    prompt: 'Cho các ion riêng biệt trong dung dịch là Ni<sup>2+</sup>, Zn<sup>2+</sup>, Ag<sup>+</sup>, Sn<sup>2+</sup>, Au<sup>3+</sup>, Pb<sup>2+</sup>. Ion có tính oxi hóa mạnh nhất và ion có tính oxi hóa yếu nhất lần lượt là',
    options: ['Au<sup>3+</sup> và Zn<sup>2+</sup>.', 'Ag<sup>+</sup> và Zn<sup>2+</sup>.', 'Ni<sup>2+</sup> và Sn<sup>2+</sup>.', 'Pb<sup>2+</sup> và Ni<sup>2+</sup>.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Thứ tự tăng dần tính oxi hóa: Zn<sup>2+</sup> < Ni<sup>2+</sup> < Sn<sup>2+</sup> < Pb<sup>2+</sup> < Ag<sup>+</sup> < Au<sup>3+</sup>.'
  },
  {
    id: 'c5_p1_6',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 6 (Tr.5)',
    type: 'mcq',
    prompt: 'Phát biểu <b>không đúng</b> là:',
    options: [
      'Fe<sup>2+</sup> oxi hóa được Cu.',
      'Tính oxi hóa của các ion tăng theo thứ tự: Fe<sup>2+</sup>, H<sup>+</sup>, Cu<sup>2+</sup>, Ag<sup>+</sup>.',
      'Fe khử được Cu<sup>2+</sup> trong dung dịch.',
      'Fe<sup>3+</sup> có tính oxi hóa mạnh hơn Cu<sup>2+</sup>.'
    ],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Vì E°(Fe<sup>2+</sup>/Fe) = −0,44 V < E°(Cu<sup>2+</sup>/Cu) = +0,34 V nên Fe<sup>2+</sup> không thể oxi hóa được Cu.'
  },
  {
    id: 'c5_p1_7',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 7 (Tr.5)',
    type: 'mcq',
    prompt: 'Trong pin điện hóa Zn–Cu, phản ứng hóa học xảy ra giữa hai dạng nào của các cặp oxi hóa – khử tương ứng? <i>(Lưu ý: trên tờ đề gốc in trùng đáp án A và D)</i>',
    options: ['Zn và Cu<sup>2+</sup>.', 'Zn và Cu.', 'Zn<sup>2+</sup> và Cu<sup>2+</sup>.', 'Zn<sup>2+</sup> và Cu.'],
    answer: 0,
    paperAnswer: 'C (Lệch!)',
    paperStatus: 'mismatch',
    explanation: 'Phản ứng xảy ra trong pin Zn–Cu là: Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu ⇒ xảy ra giữa <b>Zn và Cu<sup>2+</sup></b> (Đáp án D ở đề gốc bị lỗi in lặp lại Zn và Cu<sup>2+</sup>, ở đây đã chỉnh lại D thành Zn<sup>2+</sup> và Cu để tránh trùng).'
  },
  {
    id: 'c5_p1_8',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 8 (Tr.5)',
    type: 'mcq',
    prompt: 'Điện cực dương trong pin gọi là gì?',
    options: ['Anode.', 'Cathode.', 'Điện cực.', 'Cực âm.'],
    answer: 1,
    paperAnswer: 'B',
    paperStatus: 'ok',
    explanation: 'Trong pin điện hóa (pin Galvani): cực âm là anode (xảy ra sự oxi hóa), cực dương là cathode (xảy ra sự khử).'
  },
  {
    id: 'c5_p1_9',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 9 (Tr.5)',
    type: 'mcq',
    prompt: 'Trong quá trình hoạt động của pin điện Zn–Cu, dòng electron di chuyển từ',
    options: ['cực Zn sang cực Cu.', 'cực bên phải sang cực bên trái.', 'cathode sang anode.', 'cực dương sang cực âm.'],
    answer: 0,
    paperAnswer: 'C → A (đã sửa đỏ)',
    paperStatus: 'fixed',
    explanation: 'Trong pin Galvani, electron di chuyển ở mạch ngoài từ cực âm (anode, Zn) sang cực dương (cathode, Cu).'
  },
  {
    id: 'c5_p1_10',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 10 (Tr.5)',
    type: 'mcq',
    prompt: 'Cho biết: E°(Al<sup>3+</sup>/Al) = −1,676 V; E°(Fe<sup>2+</sup>/Fe) = −0,440 V; E°(Cu<sup>2+</sup>/Cu) = +0,340 V. Sự sắp xếp nào đúng với tính oxi hóa của các cation Al<sup>3+</sup>, Fe<sup>2+</sup> và Cu<sup>2+</sup>?',
    options: [
      'Al<sup>3+</sup> > Fe<sup>2+</sup> > Cu<sup>2+</sup>.',
      'Cu<sup>2+</sup> > Fe<sup>2+</sup> > Al<sup>3+</sup>.',
      'Cu<sup>2+</sup> > Al<sup>3+</sup> > Fe<sup>2+</sup>.',
      'Fe<sup>2+</sup> > Cu<sup>2+</sup> > Al<sup>3+</sup>.'
    ],
    answer: 1,
    paperAnswer: 'A → B (đã sửa đỏ)',
    paperStatus: 'fixed',
    explanation: 'Giá trị E° càng lớn thì tính oxi hóa của cation càng mạnh ⇒ Cu<sup>2+</sup> > Fe<sup>2+</sup> > Al<sup>3+</sup>.'
  },
  {
    id: 'c5_p1_11',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 11 (Tr.5)',
    type: 'mcq',
    prompt: 'Nếu thế khử chuẩn của điện cực dương là 0,80 V và thế khử chuẩn của điện cực âm là −0,76 V thì sức điện động chuẩn của pin Galvani tạo từ hai điện cực trên là bao nhiêu?',
    options: ['1,56 V.', '−1,56 V.', '0,04 V.', '−0,04 V.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'E°<sub>pin</sub> = E°<sub>cathode (+)</sub> − E°<sub>anode (−)</sub> = 0,80 − (−0,76) = 1,56 V.'
  },
  {
    id: 'c5_p1_12',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 12 (Tr.5)',
    type: 'mcq',
    prompt: 'Một pin điện hóa có điện cực Zn nhúng trong dung dịch ZnSO<sub>4</sub> và điện cực Cu nhúng trong dung dịch CuSO<sub>4</sub>. Sau một thời gian pin đó phóng điện thì:',
    options: [
      'Khối lượng điện cực Zn giảm còn khối lượng điện cực Cu tăng.',
      'Khối lượng điện cực Zn tăng còn khối lượng điện cực Cu giảm.',
      'Khối lượng cả hai điện cực Zn và Cu đều tăng.',
      'Khối lượng cả hai điện cực Zn và Cu đều giảm.'
    ],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Anode: Zn → Zn<sup>2+</sup> + 2e (Zn tan nên khối lượng giảm). Cathode: Cu<sup>2+</sup> + 2e → Cu (Cu bám vào nên khối lượng tăng).'
  },
  {
    id: 'c5_p1_13',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 13 (Tr.6)',
    type: 'mcq',
    prompt: 'Lựa chọn cụm từ phù hợp để hoàn thiện phát biểu sau: Pin điện hóa là công cụ chuyển hóa năng (năng lượng phản ứng hóa học) thành',
    options: ['động năng.', 'thế năng.', 'điện năng.', 'quang năng.'],
    answer: 2,
    paperAnswer: 'C',
    paperStatus: 'ok',
    explanation: 'Pin điện hóa chuyển hóa trực tiếp hóa năng thành điện năng.'
  },
  {
    id: 'c5_p1_14',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 14 (Tr.6)',
    type: 'mcq',
    prompt: 'Cho biết thế điện cực chuẩn của các cặp oxi hóa – khử Mg<sup>2+</sup>/Mg; Zn<sup>2+</sup>/Zn; Cu<sup>2+</sup>/Cu; Ag<sup>+</sup>/Ag; Hg<sup>2+</sup>/Hg lần lượt là −2,37 V; −0,76 V; 0,34 V; 0,80 V và 0,85 V. E°<sub>pin</sub> = 3,22 V là sức điện động chuẩn của pin nào trong số các pin sau?',
    options: ['Zn – Ag.', 'Mg – Zn.', 'Zn – Hg.', 'Mg – Hg.'],
    answer: 3,
    paperAnswer: 'D',
    paperStatus: 'ok',
    explanation: 'E°(Mg–Hg) = 0,85 − (−2,37) = 3,22 V.'
  },
  {
    id: 'c5_p1_15',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 15 (Tr.6)',
    type: 'mcq',
    prompt: 'Những phát biểu nào sau đây là <b>không đúng</b>?<br>(a) Một ưu điểm của acquy là tái sử dụng được nhiều lần.<br>(b) Phản ứng xảy ra trong acquy cũng giống như phản ứng xảy ra trong pin Galvani nhưng có thể đảo ngược.<br>(c) Acquy không gây ô nhiễm môi trường.<br>(d) Acquy là nguồn điện hóa học có thể hoạt động liên tục.',
    options: ['(a) và (b).', '(a), (b) và (d).', '(a) và (c).', '(c) và (d).'],
    answer: 3,
    paperAnswer: 'C → D (đã sửa đỏ)',
    paperStatus: 'fixed',
    explanation: '(c) Sai vì acquy chứa kim loại nặng (như Pb) và acid gây ô nhiễm nặng nếu không xử lý. (d) Sai vì acquy hết điện phải sạc lại, không hoạt động liên tục (pin nhiên liệu mới hoạt động liên tục).'
  },
  {
    id: 'c5_p1_16',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 16 (Tr.6)',
    type: 'mcq',
    prompt: 'Điện phân nóng chảy NaCl (điện cực trơ), ở cathode thu được chất nào sau đây?',
    options: ['HCl.', 'Cl<sub>2</sub>.', 'Na.', 'NaOH.'],
    answer: 2,
    paperAnswer: 'D → C (đã sửa)',
    paperStatus: 'fixed',
    explanation: 'Điện phân nóng chảy NaCl: tại cathode (−) xảy ra sự khử Na<sup>+</sup> + 1e → Na; tại anode (+) thu được Cl<sub>2</sub>.'
  },
  {
    id: 'c5_p1_17',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 17 (Tr.6)',
    type: 'mcq',
    prompt: 'Trong quá trình điện phân, những ion âm (anion) di chuyển về',
    options: [
      'anode, ở đây chúng bị khử.',
      'anode, ở đây chúng bị oxi hóa.',
      'cathode, ở đây chúng bị khử.',
      'cathode, ở đây chúng bị oxi hóa.'
    ],
    answer: 1,
    paperAnswer: 'B',
    paperStatus: 'ok',
    explanation: 'Trong bình điện phân, anion (−) di chuyển về cực dương (anode) và bị oxi hóa (nhường e).'
  },
  {
    id: 'c5_p1_18',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 18 (Tr.6)',
    type: 'mcq',
    prompt: 'Phát biểu nào sau đây về thứ tự điện phân trong dung dịch của các ion kim loại ở điện cực là <b>đúng</b>?',
    options: [
      'Ion kim loại ứng với thế điện cực chuẩn dương hơn sẽ được điện phân trước ở cực âm.',
      'Ion kim loại ứng với thế điện cực chuẩn âm hơn sẽ được điện phân trước ở cực âm.',
      'Ion kim loại ứng với thế điện cực chuẩn dương hơn sẽ được điện phân trước ở cực dương.',
      'Ion kim loại ứng với thế điện cực chuẩn âm hơn sẽ được điện phân trước ở cực dương.'
    ],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Ion kim loại có E° càng dương thì tính oxi hóa càng mạnh nên càng dễ bị khử (điện phân trước) ở cực âm (cathode).'
  },
  {
    id: 'c5_p1_19',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 19 (Tr.6)',
    type: 'mcq',
    prompt: 'Nhận xét nào sau đây <b>đúng</b> về quá trình điện phân ở hai điện cực?',
    options: [
      'Cation nhường electron ở cathode.',
      'Anion nhận electron ở anode.',
      'Sự oxi hóa xảy ra ở anode.',
      'Sự oxi hóa xảy ra ở cathode.'
    ],
    answer: 2,
    paperAnswer: 'A → C (đã sửa đỏ)',
    paperStatus: 'fixed',
    explanation: 'Dù ở pin điện hay bình điện phân, quy tắc bất biến là: tại <b>anode luôn xảy ra sự oxi hóa</b>, tại <b>cathode luôn xảy ra sự khử</b>.'
  },
  {
    id: 'c5_p1_20',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 20 (Tr.6)',
    type: 'mcq',
    prompt: 'Ion kim loại nào sau đây bị điện phân trong dung dịch (với điện cực graphite)?',
    options: ['Na<sup>+</sup>.', 'Cu<sup>2+</sup>.', 'Ca<sup>2+</sup>.', 'K<sup>+</sup>.'],
    answer: 1,
    paperAnswer: 'B',
    paperStatus: 'ok',
    explanation: 'Các ion kim loại đứng trước/từ Al trở về trước (K<sup>+</sup>, Na<sup>+</sup>, Ca<sup>2+</sup>...) không bị khử trong dung dịch nước; Cu<sup>2+</sup> bị khử tạo Cu.'
  },
  {
    id: 'c5_p1_21',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 21 (Tr.6)',
    type: 'mcq',
    prompt: 'Ion halide hầu như <b>không</b> bị điện phân trong dung dịch là',
    options: ['Br<sup>−</sup>.', 'I<sup>−</sup>.', 'F<sup>−</sup>.', 'Cl<sup>−</sup>.'],
    answer: 2,
    paperAnswer: 'C',
    paperStatus: 'ok',
    explanation: 'Ion F<sup>−</sup> có tính khử rất yếu nên không bị oxi hóa trong dung dịch nước (H<sub>2</sub>O bị oxi hóa thay thế).'
  },
  {
    id: 'c5_p1_22',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 22 (Tr.6)',
    type: 'mcq',
    prompt: 'Phương trình hóa học nào sau đây biểu diễn quá trình điều chế kim loại bằng phương pháp <b>điện phân nóng chảy</b>?',
    options: [
      'CaCl<sub>2</sub> → Ca + Cl<sub>2</sub>.',
      'Fe<sub>2</sub>O<sub>3</sub> + 3CO → 2Fe + 3CO<sub>2</sub>.',
      'Mg + CuSO<sub>4</sub> → MgSO<sub>4</sub> + Cu.',
      '2NaCl + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub> + Cl<sub>2</sub>.'
    ],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'CaCl<sub>2</sub> (nóng chảy) → Ca + Cl<sub>2</sub> là điện phân nóng chảy điều chế kim loại kiềm thổ Ca.'
  },
  {
    id: 'c5_p1_23',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 23 (Tr.6)',
    type: 'mcq',
    prompt: 'Trong công nghiệp, quá trình điện phân dung dịch NaCl bão hòa (điện cực trơ, có màng ngăn xốp) tạo ra khí nào sau đây ở cathode?',
    options: ['Hydrogen.', 'Chlorine.', 'Oxygen.', 'Hydrogen chloride.'],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Tại cathode (−): 2H<sub>2</sub>O + 2e → H<sub>2</sub>↑ + 2OH<sup>−</sup> ⇒ thu được khí hydrogen (H<sub>2</sub>).'
  },
  {
    id: 'c5_p1_24',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 24 (Tr.6)',
    type: 'mcq',
    prompt: 'Điện phân điện cực trơ, có màng ngăn một dung dịch chứa các ion: Fe<sup>2+</sup>, Fe<sup>3+</sup>, Cu<sup>2+</sup>. Thứ tự điện phân xảy ra ở cathode là',
    options: [
      'Fe<sup>2+</sup>, Fe<sup>3+</sup>, Cu<sup>2+</sup>.',
      'Fe<sup>2+</sup>, Cu<sup>2+</sup>, Fe<sup>3+</sup>.',
      'Fe<sup>3+</sup>, Cu<sup>2+</sup>, Fe<sup>2+</sup>.',
      'Fe<sup>3+</sup>, Fe<sup>2+</sup>, Cu<sup>2+</sup>.'
    ],
    answer: 2,
    paperAnswer: 'C',
    paperStatus: 'ok',
    explanation: 'Thứ tự tính oxi hóa giảm dần: Fe<sup>3+</sup>/Fe<sup>2+</sup> (+0,771 V) > Cu<sup>2+</sup>/Cu (+0,340 V) > Fe<sup>2+</sup>/Fe (−0,440 V) ⇒ Fe<sup>3+</sup>, Cu<sup>2+</sup>, Fe<sup>2+</sup>.'
  },
  {
    id: 'c5_p1_25',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 25 (Tr.6)',
    type: 'mcq',
    prompt: 'Dung dịch X chứa hỗn hợp các muối: NaCl, CuCl<sub>2</sub>, FeCl<sub>3</sub> và ZnCl<sub>2</sub>. <b>Kim loại</b> tách ra đầu tiên ở cathode khi điện phân dung dịch là',
    options: ['Fe.', 'Cu.', 'Zn.', 'Na.'],
    answer: 1,
    paperAnswer: 'A bị gạch (chưa khoanh B)',
    paperStatus: 'mismatch',
    explanation: 'Đầu tiên Fe<sup>3+</sup> + 1e → Fe<sup>2+</sup> (chưa có kim loại!). Tiếp theo Cu<sup>2+</sup> + 2e → <b>Cu</b> ⇒ Kim loại tách ra đầu tiên là <b>Cu</b>.'
  },
  {
    id: 'c5_p1_26',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 26 (Tr.6)',
    type: 'mcq',
    prompt: 'Dãy gồm các kim loại được điều chế trong công nghiệp bằng phương pháp điện phân hợp chất nóng chảy của chúng là',
    options: ['Fe, Ca, Al.', 'Na, Ca, Al.', 'Na, Cu, Al.', 'Na, Ca, Zn.'],
    answer: 1,
    paperAnswer: 'A → B (đã sửa đỏ)',
    paperStatus: 'fixed',
    explanation: 'Các kim loại hoạt động mạnh (nhóm IA, IIA, Al) như Na, Ca, Al được điều chế bằng phương pháp điện phân nóng chảy.'
  },
  {
    id: 'c5_p1_27',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 27 (Tr.6)',
    type: 'mcq',
    prompt: 'Điện phân dung dịch hỗn hợp gồm HCl và CuSO<sub>4</sub> có cùng nồng độ. Các chất được tạo ra đầu tiên ở anode (cực dương) và ở cathode (cực âm) lần lượt là',
    options: ['Cl<sub>2</sub> và H<sub>2</sub>.', 'Cl<sub>2</sub> và Cu.', 'O<sub>2</sub> và Cu.', 'O<sub>2</sub> và H<sub>2</sub>.'],
    answer: 1,
    paperAnswer: 'C (Lệch!)',
    paperStatus: 'mismatch',
    explanation: 'Ở anode (+): Cl<sup>−</sup> bị oxi hóa trước H<sub>2</sub>O tạo <b>Cl<sub>2</sub></b> (2Cl<sup>−</sup> → Cl<sub>2</sub> + 2e). Ở cathode (−): Cu<sup>2+</sup> (+0,34 V) bị khử trước H<sup>+</sup> (0 V) tạo <b>Cu</b> ⇒ Cl<sub>2</sub> và Cu.'
  },
  {
    id: 'c5_p1_28',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 28 (Tr.6)',
    type: 'mcq',
    prompt: 'Quá trình điện phân dung dịch NaCl (điện cực trơ, có màng ngăn) và điện phân NaCl nóng chảy (điện cực trơ) có điểm giống nhau là',
    options: [
      'tại cathode xảy ra sự khử ion Na<sup>+</sup>.',
      'tại cathode xảy ra sự khử phân tử H<sub>2</sub>O.',
      'tại anode xảy ra sự oxi hóa ion Cl<sup>−</sup>.',
      'tại anode xảy ra sự oxi hóa phân tử H<sub>2</sub>O.'
    ],
    answer: 2,
    paperAnswer: 'B → C (đã sửa đỏ)',
    paperStatus: 'fixed',
    explanation: 'Ở cả hai quá trình, tại anode (+) đều xảy ra sự oxi hóa Cl<sup>−</sup>: 2Cl<sup>−</sup> → Cl<sub>2</sub> + 2e.'
  },
  {
    id: 'c5_p1_29',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 29 (Tr.6)',
    type: 'mcq',
    prompt: 'Điện phân dung dịch Cu(NO<sub>3</sub>)<sub>2</sub> với điện cực trơ, ở anode xảy ra quá trình nào?',
    options: [
      'H<sub>2</sub>O → ½O<sub>2</sub> + 2H<sup>+</sup> + 2e.',
      'Cu → Cu<sup>2+</sup> + 2e.',
      '2H<sub>2</sub>O + 2e → 2OH<sup>−</sup> + H<sub>2</sub>.',
      'Cu<sup>2+</sup> + 2e → Cu.'
    ],
    answer: 0,
    paperAnswer: 'A',
    paperStatus: 'ok',
    explanation: 'Ion NO<sub>3</sub><sup>−</sup> không bị điện phân ở anode nên H<sub>2</sub>O bị oxi hóa: H<sub>2</sub>O → ½O<sub>2</sub> + 2H<sup>+</sup> + 2e.'
  },
  {
    id: 'c5_p1_30',
    sectionId: 'ch5-p1',
    paperLabel: 'Ch.V P.I - Câu 30 (Tr.6–7)',
    type: 'mcq',
    prompt: 'Phát biểu nào sau đây là <b>sai</b>?',
    options: [
      'Trong quá trình điện phân dung dịch (điện cực trơ), khối lượng dung dịch luôn giảm.',
      'Trong quá trình điện phân dung dịch, ở cathode luôn xảy ra quá trình khử.',
      'Trong quá trình điện phân dung dịch NaCl (có màng ngăn), pH của dung dịch tăng.',
      'Trong quá trình điện phân dung dịch, cathode luôn thu được kim loại.'
    ],
    answer: 3,
    paperAnswer: 'D',
    paperStatus: 'ok',
    explanation: 'D sai vì khi điện phân dung dịch NaCl, NaOH, H<sub>2</sub>SO<sub>4</sub>, Na<sub>2</sub>SO<sub>4</sub>... ở cathode thu được khí H<sub>2</sub>, không thu được kim loại.'
  },

  // =========================================================================
  // CHƯƠNG V: PIN ĐIỆN & ĐIỆN PHÂN — PHẦN II: ĐÚNG / SAI (10 câu)
  // =========================================================================
  {
    id: 'c5_p2_1',
    sectionId: 'ch5-p2',
    paperLabel: 'Ch.V P.II - Câu 1 (Tr.7)',
    type: 'tf',
    prompt: 'Cho biết giá trị thế điện cực chuẩn của một số cặp oxi hóa – khử như sau: E°(Zn<sup>2+</sup>/Zn) = −0,76 V; E°(Pb<sup>2+</sup>/Pb) = −0,13 V; E°(Cu<sup>2+</sup>/Cu) = +0,34 V. Cho các phát biểu sau:',
    statements: [
      { key: 'a', text: 'Trộn dung dịch lead(II) nitrate với dung dịch copper(II) nitrate không xảy ra phản ứng.', answer: true },
      { key: 'b', text: 'Nhúng một lá kẽm trong dung dịch copper(II) nitrate xảy ra phản ứng tạo zinc nitrate và kim loại đồng.', answer: true },
      { key: 'c', text: 'Nhúng một lá đồng trong dung dịch lead(II) nitrate xảy ra phản ứng tạo copper(II) nitrate và kim loại chì.', answer: false },
      { key: 'd', text: 'Tính oxi hóa của Cu<sup>2+</sup> > Pb<sup>2+</sup>; Pb<sup>2+</sup> có thể oxi hóa Cu tạo ra Cu<sup>2+</sup> và Pb.', answer: false }
    ],
    paperAnswer: '(S→Đ) - Đ - S - (Đ→S)',
    paperStatus: 'fixed',
    explanation: 'a) Đúng (2 muối nitrate tan không phản ứng với nhau). b) Đúng (Zn đứng trước Cu). c) Sai (Cu đứng sau Pb nên không đẩy được Pb). d) Sai ở vế sau (Cu<sup>2+</sup> oxi hóa Pb, không phải ngược lại).'
  },
  {
    id: 'c5_p2_2',
    sectionId: 'ch5-p2',
    paperLabel: 'Ch.V P.II - Câu 2 (Tr.7)',
    type: 'tf',
    diagram: 'galvani_zncu',
    prompt: 'Cho cấu tạo của pin Galvani Zn–Cu như hình dưới:',
    statements: [
      { key: 'a', text: 'Thanh Zn là cực âm (anode) và thanh Cu là cực dương (cathode).', answer: true },
      { key: 'b', text: 'Phản ứng xảy ra trong pin là: Zn(s) + Cu<sup>2+</sup>(aq) → Zn<sup>2+</sup>(aq) + Cu(s).', answer: true },
      { key: 'c', text: 'Khi Zn(s) hoặc Cu<sup>2+</sup>(aq) hết thì phản ứng trong pin sẽ ngừng lại.', answer: true },
      { key: 'd', text: 'Sức điện động của pin không thay đổi cho đến khi phản ứng trong pin xảy ra hoàn toàn.', answer: false }
    ],
    paperAnswer: 'Đ - Đ - Đ - S',
    paperStatus: 'ok',
    explanation: 'a), b), c) Đúng. d) Sai vì trong quá trình pin phóng điện, nồng độ Cu<sup>2+</sup> giảm và Zn<sup>2+</sup> tăng nên sức điện động của pin giảm dần về 0.'
  },
  {
    id: 'c5_p2_3',
    sectionId: 'ch5-p2',
    paperLabel: 'Ch.V P.II - Câu 3 (Tr.7)',
    type: 'tf',
    prompt: 'Cho các phát biểu sau:',
    statements: [
      { key: 'a', text: 'Khi tham gia phản ứng, các nguyên tử kim loại (Al, Zn, Cu,...) chỉ có thể đóng vai trò là chất khử.', answer: true },
      { key: 'b', text: 'Khi tham gia phản ứng, các ion kim loại (Mg<sup>2+</sup>, Fe<sup>2+</sup>, Cu<sup>2+</sup>,...) chỉ có thể đóng vai trò là chất oxi hóa.', answer: false },
      { key: 'c', text: 'Giá trị thế điện cực chuẩn càng nhỏ thì dạng khử có tính khử càng mạnh, dạng oxi hóa có tính oxi hóa càng yếu.', answer: true },
      { key: 'd', text: 'Thực nghiệm không đo được giá trị tuyệt đối của thế điện cực chuẩn nhưng đo được sự chênh lệch điện thế giữa hai điện cực ở điều kiện chuẩn.', answer: true }
    ],
    paperAnswer: '(S→Đ) - (Đ→S) - Đ - Đ',
    paperStatus: 'fixed',
    explanation: 'a) Đúng (kim loại số oxi hóa 0 chỉ tăng lên dương ⇒ luôn là chất khử). b) Sai vì ion Fe<sup>2+</sup> có thể tăng lên Fe<sup>3+</sup> (chất khử) hoặc giảm về Fe (chất oxi hóa). c), d) Đúng.'
  },
  {
    id: 'c5_p2_4',
    sectionId: 'ch5-p2',
    paperLabel: 'Ch.V P.II - Câu 4 (Tr.7)',
    type: 'tf',
    prompt: 'Thế điện cực chuẩn của các cặp oxi hóa – khử của kim loại M<sup>+</sup>/M và R<sup>2+</sup>/R lần lượt là +0,799 V và +0,34 V. Ở điều kiện chuẩn:',
    statements: [
      { key: 'a', text: 'M có tính khử yếu hơn R.', answer: true },
      { key: 'b', text: 'M<sup>+</sup> có tính oxi hóa yếu hơn R<sup>2+</sup>.', answer: false },
      { key: 'c', text: 'Ion H<sup>+</sup> oxi hóa được M thành H<sub>2</sub>.', answer: false },
      { key: 'd', text: 'R khử được ion M<sup>+</sup> thành M.', answer: true }
    ],
    paperAnswer: 'Đ→S (Lệch ý a!) - S - S - Đ',
    paperStatus: 'mismatch',
    explanation: 'Vì E°(M<sup>+</sup>/M) = +0,799 V > E°(R<sup>2+</sup>/R) = +0,34 V (M là Ag, R là Cu):<br>• <b>a) Đúng!</b> (Tính khử M &lt; R; trên giấy bút chì làm Đ là đúng, nét bút đỏ gạch sang S bị nhầm!).<br>• b) Sai (tính oxi hóa M<sup>+</sup> &gt; R<sup>2+</sup>).<br>• c) Sai (E° &gt; 0 nên M không tan trong H<sup>+</sup>).<br>• d) Đúng (R + 2M<sup>+</sup> → R<sup>2+</sup> + 2M).'
  },
  {
    id: 'c5_p2_5',
    sectionId: 'ch5-p2',
    paperLabel: 'Ch.V P.II - Câu 5 (Tr.7)',
    type: 'tf',
    diagram: 'galvani_abcde',
    prompt: 'Xét pin Galvani tạo bởi hai điện cực kim loại như sơ đồ dưới đây:',
    statements: [
      { key: 'a', text: 'A là anode, E là cathode, C là cầu muối.', answer: true },
      { key: 'b', text: 'Nếu A là Zn thì B phải là ZnSO<sub>4</sub>.', answer: false },
      { key: 'c', text: 'Nếu C chứa KNO<sub>3</sub> thì ion K<sup>+</sup> được chuyển từ C vào D.', answer: true },
      { key: 'd', text: 'Chiều dòng điện ở mạch ngoài từ A sang E.', answer: false }
    ],
    paperAnswer: 'Đ - S - Đ - S',
    paperStatus: 'ok',
    explanation: 'a) Đúng (quy ước anode bên trái, cathode bên phải). b) Sai (B có thể là bất kỳ dung dịch muối tan nào của Zn<sup>2+</sup> như Zn(NO<sub>3</sub>)<sub>2</sub>, ZnCl<sub>2</sub>...). c) Đúng (cation K<sup>+</sup> di chuyển về phía cathode D). d) Sai (electron đi từ A→E nên chiều dòng điện quy ước đi từ E→A).'
  },
  {
    id: 'c5_p2_6',
    sectionId: 'ch5-p2',
    paperLabel: 'Ch.V P.II - Câu 6 (Tr.7)',
    type: 'tf',
    prompt: 'Cho các phát biểu sau về hiện tượng điện phân:',
    statements: [
      { key: 'a', text: 'Điện phân là một quá trình oxi hóa – khử xảy ra trên bề mặt điện cực dưới tác dụng của dòng điện một chiều đi qua dung dịch chất điện li hoặc chất điện li nóng chảy.', answer: true },
      { key: 'b', text: 'Phản ứng điện phân là phản ứng oxi hóa – khử tự diễn biến.', answer: false },
      { key: 'c', text: 'Các chất tham gia vào quá trình điện phân có thể là chất rắn nóng chảy hoặc dung dịch.', answer: true },
      { key: 'd', text: 'Khi điện phân dung dịch, nước không tham gia vào quá trình điện phân.', answer: false }
    ],
    paperAnswer: 'Đ - S - Đ - S',
    paperStatus: 'ok',
    explanation: 'a), c) Đúng. b) Sai (phản ứng điện phân không tự diễn biến, cần nguồn điện ngoài). d) Sai (nước có thể bị điện phân ở cathode hoặc anode).'
  },
  {
    id: 'c5_p2_7',
    sectionId: 'ch5-p2',
    paperLabel: 'Ch.V P.II - Câu 7 (Tr.7)',
    type: 'tf',
    prompt: 'Hiện tượng điện phân có nhiều ứng dụng trong thực tiễn sản xuất và đời sống như luyện kim, tinh chế kim loại, mạ điện...',
    statements: [
      { key: 'a', text: 'Trong quá trình điện phân dung dịch CuSO<sub>4</sub> (điện cực trơ), khối lượng dung dịch giảm.', answer: true },
      { key: 'b', text: 'Trong quá trình điện phân dung dịch, ở cathode luôn xảy ra quá trình khử.', answer: true },
      { key: 'c', text: 'Trong quá trình điện phân dung dịch NaCl (điện cực trơ, có màng ngăn), pH của dung dịch tăng.', answer: true },
      { key: 'd', text: 'Trong quá trình điện phân dung dịch, cathode luôn thu được kim loại.', answer: false }
    ],
    paperAnswer: 'Đ - Đ - Đ - S',
    paperStatus: 'ok',
    explanation: 'a) Đúng (tạo Cu↓ và O<sub>2</sub>↑ thoát khỏi dung dịch). b) Đúng. c) Đúng (sinh ra NaOH làm pH tăng). d) Sai (có thể thu khí H<sub>2</sub>).'
  },
  {
    id: 'c5_p2_8',
    sectionId: 'ch5-p2',
    paperLabel: 'Ch.V P.II - Câu 8 (Tr.7–8)',
    type: 'tf',
    prompt: 'Xét quá trình điện phân dung dịch NaCl bão hòa <b>không có màng ngăn</b>:',
    statements: [
      { key: 'a', text: 'Quá trình xảy ra tại cathode là Na<sup>+</sup> + 1e → Na.', answer: false },
      { key: 'b', text: 'Quá trình xảy ra tại anode là 2Cl<sup>−</sup> → Cl<sub>2</sub> + 2e.', answer: true },
      { key: 'c', text: 'Dung dịch thu được sau phản ứng là dung dịch NaOH.', answer: false },
      { key: 'd', text: 'Cho mẩu giấy màu vào dung dịch sau phản ứng thấy mẩu giấy mất màu.', answer: true }
    ],
    paperAnswer: '(Đ→S) - (S→Đ) - (Đ→S) - Đ',
    paperStatus: 'fixed',
    explanation: 'a) Sai (tại cathode là 2H<sub>2</sub>O + 2e → H<sub>2</sub> + 2OH<sup>−</sup>). b) Đúng. c) Sai (không màng ngăn nên Cl<sub>2</sub> + 2NaOH → NaCl + NaClO + H<sub>2</sub>O, thu nước Javel). d) Đúng (NaClO có tính oxi hóa mạnh làm mất màu giấy màu).'
  },
  {
    id: 'c5_p2_9',
    sectionId: 'ch5-p2',
    paperLabel: 'Ch.V P.II - Câu 9 (Tr.8)',
    type: 'tf',
    diagram: 'al_electrolysis',
    prompt: 'Trong công nghiệp, kim loại Al được sản xuất bằng phương pháp điện phân nóng chảy hỗn hợp Al<sub>2</sub>O<sub>3</sub> và cryolite theo sơ đồ như hình dưới đây:',
    statements: [
      { key: 'a', text: 'Cực (1) và (2) lần lượt là cực âm (anode) và cực dương (cathode).', answer: false },
      { key: 'b', text: 'Chất X nóng chảy vừa là nguyên liệu của quá trình điện phân, vừa bảo vệ Al sinh ra không bị oxi hóa bởi khí oxygen.', answer: true },
      { key: 'c', text: 'Các thanh điện cực (1) sẽ bị mòn dần trong quá trình sản xuất Al do bị oxi hóa thành CO<sub>2</sub>, CO.', answer: true },
      { key: 'd', text: 'Chất Y nóng chảy chủ yếu là Al.', answer: true }
    ],
    paperAnswer: 'S - Đ - Đ - Đ',
    paperStatus: 'ok',
    explanation: 'a) Sai vì trong điện phân, cực (1) nối dấu (+) là cực dương (anode), cực (2) nối dấu (−) là cực âm (cathode). b), c), d) Đúng.'
  },
  {
    id: 'c5_p2_10',
    sectionId: 'ch5-p2',
    paperLabel: 'Ch.V P.II - Câu 10 (Tr.8)',
    type: 'tf',
    prompt: 'Điện phân dung dịch MSO<sub>4</sub> (M là kim loại) với điện cực trơ, cường độ dòng điện không đổi. Sau thời gian t giây, thu được a mol khí ở anode. Nếu thời gian điện phân là 2t giây thì tổng số mol khí thu được ở cả hai điện cực là 2,5a mol. Giả sử hiệu suất điện phân là 100%, khí sinh ra không tan trong nước.',
    statements: [
      { key: 'a', text: 'Tại thời điểm 2t giây, có bọt khí ở cathode.', answer: true },
      { key: 'b', text: 'Tại thời điểm t giây, ion M<sup>2+</sup> chưa bị điện phân hết.', answer: true },
      { key: 'c', text: 'Dung dịch sau điện phân có pH < 7.', answer: true },
      { key: 'd', text: 'Khi thu được 1,78a mol khí ở anode thì vẫn chưa xuất hiện bọt khí ở cathode.', answer: false }
    ],
    paperAnswer: '(S→Đ) - Đ - (S→Đ) - S',
    paperStatus: 'fixed',
    explanation: 'Anode luôn sinh O<sub>2</sub>: tại t giây có a mol O<sub>2</sub> (n<sub>e</sub> = 4a); tại 2t giây có 2a mol O<sub>2</sub> (n<sub>e</sub> = 8a).<br>Tổng khí tại 2t là 2,5a ⇒ n(H<sub>2</sub> cathode) = 0,5a mol ⇒ n<sub>e</sub>(tạo H<sub>2</sub>) = 1a ⇒ n<sub>e</sub>(khử hết M<sup>2+</sup>) = 8a − a = 7a.<br>• a) Đúng (có 0,5a mol H<sub>2</sub>).<br>• b) Đúng (tại t giây n<sub>e</sub> = 4a &lt; 7a).<br>• c) Đúng (tạo H<sub>2</sub>SO<sub>4</sub> nên pH &lt; 7).<br>• d) Sai (M<sup>2+</sup> hết khi n<sub>O2</sub> = 7a/4 = 1,75a; nên tại 1,78a &gt; 1,75a đã xuất hiện khí H<sub>2</sub> ở cathode).'
  },

  // =========================================================================
  // CHƯƠNG V: PIN ĐIỆN & ĐIỆN PHÂN — PHẦN III: TRẢ LỜI NGẮN (10 câu)
  // =========================================================================
  {
    id: 'c5_p3_1',
    sectionId: 'ch5-p3',
    paperLabel: 'Ch.V P.III - Câu 1 (Tr.8)',
    type: 'short',
    prompt: 'Cho các cặp oxi hóa – khử của kim loại và thế điện cực chuẩn tương ứng:<table><tr><th>Cặp oxi hóa – khử</th><td>Na<sup>+</sup>/Na</td><td>Ca<sup>2+</sup>/Ca</td><td>Ni<sup>2+</sup>/Ni</td><td>Au<sup>3+</sup>/Au</td></tr><tr><th>Thế điện cực chuẩn (V)</th><td>−2,713</td><td>−2,84</td><td>−0,257</td><td>+1,52</td></tr></table>Trong các kim loại trên, số kim loại tác dụng được với dung dịch HCl ở điều kiện chuẩn, giải phóng khí H<sub>2</sub> là:',
    answer: '3',
    accepted: ['3'],
    paperAnswer: '3',
    paperStatus: 'ok',
    explanation: 'Các kim loại có E° &lt; 0 đều phản ứng với dung dịch HCl giải phóng H<sub>2</sub> gồm: Na, Ca, Ni ⇒ <b>3</b> kim loại (Au không phản ứng).'
  },
  {
    id: 'c5_p3_2',
    sectionId: 'ch5-p3',
    paperLabel: 'Ch.V P.III - Câu 2 (Tr.8)',
    type: 'short',
    prompt: 'Cho dãy các kim loại và ion sau: Zn, Fe, Zn<sup>2+</sup>, Fe<sup>2+</sup>, Fe<sup>3+</sup>. Có bao nhiêu cặp oxi hóa – khử có thể tạo từ các kim loại và ion đó?',
    answer: '3',
    accepted: ['3', '4'],
    paperAnswer: '3 → 4 (bút đỏ)',
    paperStatus: 'fixed',
    explanation: 'Các cặp oxi hóa – khử tiêu chuẩn trong SGK: Zn<sup>2+</sup>/Zn, Fe<sup>2+</sup>/Fe và Fe<sup>3+</sup>/Fe<sup>2+</sup> (<b>3 cặp</b>). <i>Lưu ý: Nếu tính thêm cặp mở rộng Fe<sup>3+</sup>/Fe (Fe<sup>3+</sup> + 3e ⇌ Fe, E° = −0,037 V) như bút đỏ trên lớp sửa thì là <b>4 cặp</b> — hệ thống chấp nhận cả 3 và 4.</i>'
  },
  {
    id: 'c5_p3_3',
    sectionId: 'ch5-p3',
    paperLabel: 'Ch.V P.III - Câu 3 (Tr.8)',
    type: 'short',
    prompt: 'Cho biết các giá trị thế điện cực chuẩn của các cặp oxi hóa – khử sau:<table><tr><th>Cặp oxi hóa – khử</th><td>Li<sup>+</sup>/Li</td><td>Na<sup>+</sup>/Na</td><td>Mg<sup>2+</sup>/Mg</td><td>Zn<sup>2+</sup>/Zn</td><td>Fe<sup>2+</sup>/Fe</td><td>Ni<sup>2+</sup>/Ni</td></tr><tr><th>E° (V)</th><td>−3,04</td><td>−2,713</td><td>−2,356</td><td>−0,763</td><td>−0,440</td><td>−0,257</td></tr></table>Trong các kim loại Li, Ba, Na, Mg, Fe, Ni, có bao nhiêu kim loại có tính khử mạnh hơn kẽm (Zn)?',
    answer: '4',
    accepted: ['4'],
    paperAnswer: '5 → 3 (Lệch!)',
    paperStatus: 'mismatch',
    explanation: 'Các kim loại trong đề hỏi có tính khử mạnh hơn Zn gồm: <b>Li, Ba, Na, Mg</b> (cả 4 kim loại đều đứng trước Zn; Ba có E°(Ba<sup>2+</sup>/Ba) = −2,905 V). <i>Chú ý: bảng số liệu bị thiếu cột Ba<sup>2+</sup>/Ba nên trên giấy bút đỏ đếm sót Ba thành 3!</i>'
  },
  {
    id: 'c5_p3_4',
    sectionId: 'ch5-p3',
    paperLabel: 'Ch.V P.III - Câu 4 (Tr.8)',
    type: 'short',
    prompt: 'Điện phân với điện cực trơ, có màng ngăn các dung dịch sau: KCl, CuSO<sub>4</sub>, AgNO<sub>3</sub>, CuCl<sub>2</sub>, MgCl<sub>2</sub>, NiSO<sub>4</sub>, ZnCl<sub>2</sub>. Số dung dịch sau điện phân có pH &lt; 7 là bao nhiêu?',
    answer: '3',
    accepted: ['3'],
    paperAnswer: '3',
    paperStatus: 'ok',
    explanation: 'Dung dịch sau điện phân có pH &lt; 7 (tạo acid) gồm: CuSO<sub>4</sub> (→ H<sub>2</sub>SO<sub>4</sub>), AgNO<sub>3</sub> (→ HNO<sub>3</sub>) và NiSO<sub>4</sub> (→ H<sub>2</sub>SO<sub>4</sub>) ⇒ <b>3</b> dung dịch.'
  },
  {
    id: 'c5_p3_5',
    sectionId: 'ch5-p3',
    paperLabel: 'Ch.V P.III - Câu 5 (Tr.8)',
    type: 'short',
    prompt: 'Điện phân với điện cực trơ, có màng ngăn giữa 2 điện cực các dung dịch sau: NaCl, AgNO<sub>3</sub>, KNO<sub>3</sub>, CuCl<sub>2</sub>, CuSO<sub>4</sub>, ZnCl<sub>2</sub>. Số dung dịch sau khi điện phân hoàn toàn có khả năng hòa tan Al<sub>2</sub>O<sub>3</sub> là bao nhiêu?',
    answer: '3',
    accepted: ['3'],
    paperAnswer: '3',
    paperStatus: 'ok',
    explanation: 'Al<sub>2</sub>O<sub>3</sub> là oxide lưỡng tính, tan trong acid mạnh hoặc base mạnh. Sau điện phân tạo base/acid mạnh gồm: NaCl (→ NaOH), AgNO<sub>3</sub> (→ HNO<sub>3</sub>) và CuSO<sub>4</sub> (→ H<sub>2</sub>SO<sub>4</sub>) ⇒ <b>3</b> dung dịch.'
  },
  {
    id: 'c5_p3_6',
    sectionId: 'ch5-p3',
    paperLabel: 'Ch.V P.III - Câu 6 (Tr.8)',
    type: 'short',
    prompt: 'Cho dãy các cation: Na<sup>+</sup>, Mg<sup>2+</sup>, Ag<sup>+</sup> và Cu<sup>2+</sup>. Số cation bị điện phân trong dung dịch khi sử dụng điện cực graphite là bao nhiêu?',
    answer: '2',
    accepted: ['2'],
    paperAnswer: '3 → 2 (đã sửa đỏ)',
    paperStatus: 'fixed',
    explanation: 'Na<sup>+</sup> và Mg<sup>2+</sup> không bị điện phân trong dung dịch. Chỉ có <b>Ag<sup>+</sup> và Cu<sup>2+</sup></b> bị điện phân ⇒ <b>2</b> cation.'
  },
  {
    id: 'c5_p3_7',
    sectionId: 'ch5-p3',
    paperLabel: 'Ch.V P.III - Câu 7 (Tr.8)',
    type: 'short',
    prompt: 'Cho dãy các anion: F<sup>−</sup>, Cl<sup>−</sup>, Br<sup>−</sup>, NO<sub>3</sub><sup>−</sup> và SO<sub>4</sub><sup>2−</sup>. Số anion bị điện phân trong dung dịch là bao nhiêu?',
    answer: '2',
    accepted: ['2'],
    paperAnswer: '2',
    paperStatus: 'ok',
    explanation: 'Các anion gốc acid có oxygen (NO<sub>3</sub><sup>−</sup>, SO<sub>4</sub><sup>2−</sup>) và F<sup>−</sup> không bị điện phân trong dung dịch. Chỉ có <b>Cl<sup>−</sup> và Br<sup>−</sup></b> bị điện phân ⇒ <b>2</b> anion.'
  },
  {
    id: 'c5_p3_8',
    sectionId: 'ch5-p3',
    paperLabel: 'Ch.V P.III - Câu 8 (Tr.8)',
    type: 'short',
    prompt: 'Cho biết: E°(Zn<sup>2+</sup>/Zn) = −0,763 V; E°(Ag<sup>+</sup>/Ag) = +0,799 V. Một pin điện hóa được tạo bởi hai cặp oxi hóa – khử là Zn<sup>2+</sup>/Zn và Ag<sup>+</sup>/Ag. Sức điện động chuẩn của pin là bao nhiêu <b>milivolt (mV)</b>?',
    answer: '1562',
    accepted: ['1562'],
    paperAnswer: '1,562 → 1562 (đã sửa đỏ)',
    paperStatus: 'fixed',
    explanation: 'E°<sub>pin</sub> = 0,799 − (−0,763) = 1,562 V = <b>1562 mV</b> (nhớ đổi đơn vị V sang mV!).'
  },
  {
    id: 'c5_p3_9',
    sectionId: 'ch5-p3',
    paperLabel: 'Ch.V P.III - Câu 9 (Tr.8)',
    type: 'short',
    prompt: 'Pin điện hóa X–Y được tạo bởi hai cặp oxi hóa – khử là X<sup>2+</sup>/X và Y<sup>2+</sup>/Y. Sức điện động chuẩn của pin là 1,10 V. Thế điện cực chuẩn của cặp X<sup>2+</sup>/X là −0,76 V. Thế điện cực chuẩn (tính theo V) của cặp Y<sup>2+</sup>/Y là bao nhiêu?',
    answer: '0,34',
    accepted: ['0,34', '0.34', '+0,34', '+0.34'],
    paperAnswer: '0,34',
    paperStatus: 'ok',
    explanation: 'Trong pin X–Y: X là anode (−), Y là cathode (+).<br>E°<sub>pin</sub> = E°(Y<sup>2+</sup>/Y) − E°(X<sup>2+</sup>/X) ⇒ E°(Y<sup>2+</sup>/Y) = 1,10 + (−0,76) = <b>0,34 V</b>.'
  },
  {
    id: 'c5_p3_10',
    sectionId: 'ch5-p3',
    paperLabel: 'Ch.V P.III - Câu 10 (Tr.8)',
    type: 'short',
    prompt: 'Ở trạng thái chuẩn, pin Ni–Sn có sức điện động 0,12 V, pin Zn–Cu có sức điện động 1,102 V, pin Sn–Cu có sức điện động 0,597 V. Sức điện động chuẩn của pin Zn–Ni bằng bao nhiêu volt (V)? <i>(Làm tròn kết quả đến hàng phần trăm)</i>',
    answer: '0,39',
    accepted: ['0,39', '0.39'],
    paperAnswer: '0,39',
    paperStatus: 'ok',
    explanation: 'E°(Sn) − E°(Ni) = 0,12 V; E°(Cu) − E°(Sn) = 0,597 V ⇒ E°(Cu) − E°(Ni) = 0,717 V.<br>E°(Zn–Ni) = [E°(Cu) − E°(Zn)] − [E°(Cu) − E°(Ni)] = 1,102 − 0,717 = 0,385 V ≈ <b>0,39 V</b>.'
  }
];
