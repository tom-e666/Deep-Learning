"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "vi" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  vi: {
    title: "Lịch sử & Góc nhìn Hình học của Deep Learning",
    subtitle: "Sự tiến hóa từ các lý thuyết toán học đến kiến trúc mạng nơ-ron hiện đại.",
    langSwitch: "English",
    toc: "Mục lục",
    
    // Window 1: Winter
    w1_title: "1. BÌNH MINH & MÙA ĐÔNG AI (Trước 1980s)",
    w1_time: "Trước 1980s",
    w1_text_title: "Sự sụp đổ của Perceptron",
    w1_text_content: "Năm 1957, Frank Rosenblatt công bố Perceptron—mô hình phân loại tuyến tính học từ dữ liệu. Kỳ vọng AGI bùng nổ. Năm 1969, Marvin Minsky và Seymour Papert xuất bản cuốn sách Perceptron, chứng minh toán học rằng mô hình một lớp không thể giải quyết bài toán phi tuyến cơ bản nhất: hàm logic XOR. Phán quyết này chặt đứt mọi nguồn quỹ nghiên cứu, kích nổ \"Mùa đông AI\" đầu tiên kéo dài hơn một thập kỷ.",
    w1_image_caption: "Sơ đồ mạng Perceptron một lớp: Đầu vào xi, tổ hợp tuyến tính ∑ wixi + b đi qua hàm bước nhảy (Heaviside) trả ra đầu ra nhị phân. Sơ đồ minh họa ranh giới quyết định (Decision Boundary) bắt buộc phải là một siêu phẳng (Hyperplane) thẳng đứng.",
    w1_interactive_title: "Bất lực trước XOR",
    w1_interactive_desc: "Giao diện hệ tọa độ 2D chứa 4 điểm dữ liệu của hàm logic XOR: (0,0) → 0, (1,1) → 0, (0,1) → 1, (1,0) → 1. Tương tác: Người dùng điều khiển một đường thẳng (tương ứng với siêu phẳng phân loại của Perceptron). Trải nghiệm: Bất kể xoay hoặc tịnh tiến đường thẳng theo hướng nào, người dùng không thể chia cắt hoàn toàn các điểm có nhãn 0 ra khỏi các điểm có nhãn 1.",
    
    // Window 2: UAT
    w2_title: "2. ĐỊNH LÝ UAT – GIẤY KHAI SINH TOÁN HỌC (1989)",
    w2_time: "1989 - 1991",
    w2_text_title: "Lời Biện Hộ của Giải Tích Hàm",
    w2_text_content: "Năm 1989, George Cybenko dập tắt hoài nghi bằng Định lý xấp xỉ vạn năng (UAT) cho hàm kích hoạt Sigmoid. Bản chất chứng minh dựa trên Giải tích hàm và đòn phản chứng: Nếu tồn tại một hàm liên tục nằm ngoài tầm xấp xỉ của mạng thần kinh, thì theo định lý Hahn-Banach, phải tồn tại một thước đo trực giao μ phi-rỗng vuông góc với mọi neuron. Cybenko chứng minh thước đo này bắt buộc bằng 0, nghĩa là mạng thần kinh bao phủ trù mật (dense) trong không gian hàm liên tục. Năm 1991, Kurt Hornik tổng quát hóa định lý: Sức mạnh không nằm ở bản thân hàm Sigmoid, mà nằm ở chính cấu trúc đa lớp phi tuyến.",
    w2_math_desc: "Công thức xấp xỉ vạn năng với cấu trúc một lớp ẩn (độ rộng N → ∞), trong đó σ là hàm kích hoạt phi tuyến, tăng đơn điệu và bị chặn.",
    w2_interactive_title: "Cơ chế Xếp Gạch (Riemann Sum Approximation)",
    w2_interactive_desc: "Đồ thị biểu diễn một đường cong liên tục phức tạp f(x) và một hàm xấp xỉ được cấu thành từ hiệu số của 2 hàm Sigmoid. Tương tác: Kéo thanh trượt w (trọng số) để Sigmoid chuyển thành vách đứng, tạo ra tháp xung (Pulse function) có độ rộng hữu hạn. Tăng số neuron N để xếp chồng các tháp xung, khớp khít vào đường cong gốc tựa tích phân Riemann.",
    w2_slider_w: "Độ dốc (w):",
    w2_slider_n: "Số lượng Neuron (N):",
    w2_legend_approx: "Đường liền nét: Xấp xỉ UAT của",
    w2_legend_approx_tail: "(dùng Mafs).",
    w2_legend_target: "Đường màu xám: Hàm liên tục đích",
    w2_legend_slope_desc: "Điều chỉnh độ dốc w để làm bén các hàm Sigmoid thành hàm bước.",

    // Window 3: Manifold
    w3_title: "3. GIẢ THUYẾT ĐA TẠP (Đầu 2000s)",
    w3_time: "Đầu 2000s",
    w3_text_title: "Bản chất của Dữ liệu Tự nhiên",
    w3_text_content: "Năm 2000, các nghiên cứu giảm chiều phi tuyến (Isomap, LLE) định hình Giả thuyết Đa tạp (Manifold Hypothesis). Dữ liệu thô phân bộ trong không gian gốc siêu cao chiều (Ambient Space) nhưng thông tin thực sự bị giới hạn ở số bậc tự do rất thấp, phân bố tập trung trên một cấu trúc hình học thấp chiều được nhúng, uốn cong và vò nát gọi là Đa tạp (Manifold).",
    w3_image_caption: "Viên Giấy Vò Nát: Trực quan hóa cấu trúc dữ liệu dạng cuộn Thụy Sĩ (Swiss Roll) trong không gian 3D. Các điểm dữ liệu khác nhãn nằm xen kẽ nếu đo bằng khoảng cách hình học Euclide thông thường, biểu thị sự xoắn bện của không gian khi chưa được gỡ rối.",
    w3_interactive_title: "Disentanglement (Gỡ Rối Không Gian)",
    w3_interactive_desc: "Mô hình toán học 3D động của một đa tạp bị cuộn tròn. Tương tác: Bấm nút \"Chạy các Lớp ẩn (Run Hidden Layers)\". Trải nghiệm: Hoạt ảnh mô phỏng tác động của ma trận trọng số W (xoay, kéo giãn) kết hợp hàm phi tuyến (bẻ gập). Qua từng lớp, cuộn không gian 3D dần được kéo phẳng thành mặt phẳng 2D tuyến tính, tách biệt hoàn toàn hai cụm dữ liệu.",
    w3_btn_run: "Chạy các Lớp ẩn (Run Hidden Layers)",
    w3_btn_reset: "Đặt lại (Reset)",
    w3_status_tangled: "Không gian gốc (Chưa được gỡ rối)",
    w3_status_untangled: "Không gian ẩn (Đã gỡ rối thành công)",
    w3_layer_input: "Lớp 0 (Đầu vào)",
    w3_layer_output: "Lớp 4 (Đầu ra)",

    // Window 4: AlexNet
    w4_title: "4. CÚ HÍCH ALEXNET (2012)",
    w4_time: "2012",
    w4_text_title: "Thực Nghiệm Đè Bẹp Lý Thuyết",
    w4_text_content: "Năm 2012, Alex Krizhevsky, Ilya Sutskever và Geoffrey Hinton công bố AlexNet tại cuộc thi ImageNet, đè bẹp các thuật toán thị giác truyền thống. Ý tưởng mạng nhân chập sâu (Deep CNN) vốn có từ thập niên 1990 nhưng bất khả thi trong quá khứ. AlexNet tạo ra bước ngoặt nhờ ba yếu tố thực dụng: Tận dụng kiến trúc tính toán song song của GPU (NVIDIA GTX 580), tập dữ liệu dán nhãn khổng lồ ImageNet, và thay thế hàm Sigmoid bằng hàm ReLU (max(0, x)) để triệt tiêu hiện tượng tiêu biến đạo hàm (Vanishing Gradient). Kỷ nguyên Deep Learning chính thức được giải phóng từ đây.",
    w4_image_caption: "Sơ đồ chi tiết mạng AlexNet: Gồm 5 lớp chập (Convolutional) và 3 lớp kết nối đầy đủ (Fully Connected). Minh họa trực quan cách các lớp đầu tiên trích xuất đặc trưng hình học thô (cạnh, góc, hướng bóng), các lớp giữa tích hợp thành cấu trúc phức tạp (kết cấu, bộ phận), và lớp cuối đưa ra nhãn cụ thể.",

    // Window 5: SAE / Modern Era
    w5_title: "5. KỶ NGUYÊN MINH BẠCH (Hiện tại)",
    w5_time: "Hiện tại",
    w5_text_title: "Hiện tượng Chồng Chập Không Gian (Superposition)",
    w5_text_content: "Các kiến trúc lớn hiện đại (Transformers) đối mặt với bài toán hiệu năng: Số lượng khái niệm thực tế lớn hơn nhiều so với số lượng neuron vật lý có sẵn (d_model). Mạng giải quyết bằng cơ chế Superposition (Chồng chập): Nén hàng triệu khái niệm thành các hướng vector không trực giao trong không gian ẩn. Một neuron đơn lẻ sẽ phản hồi với nhiều khái niệm phi logic (Polysemantic), biến mô hình thành một \"hộp đen\". Năm 2024–2026, Anthropic và OpenAI giải mã thành công hiện tượng này bằng cách gắn các mạng phụ Sparse Autoencoders (SAE). SAE chủ động kéo giãn không gian nén ra gấp trăm lần kết hợp hàm phạt thưa thớt (L1), vuốt phẳng các nếp gấp đa tạp để cô lập chính xác từng chiều khái niệm độc lập một cách tường minh (Mechanistic Interpretability).",
    w5_math_desc: "Hệ Cơ Sở Thưa: Phương trình phân rã trạng thái ẩn x của mô hình qua SAE. Không gian đặc trưng M >> d_model nhưng vector kích hoạt f(x) cực kỳ thưa (Sparse).",
    w5_image_caption: "Bản đồ Đa tạp Khái niệm (Concept Map): Sơ đồ biểu diễn kết quả trích xuất từ SAE. Đồ thị chỉ ra các cụm vector khái niệm thuần túy sau khi gỡ rối (trục bảo mật, trục châm biếm, trục biểu cảm). Minh họa quỹ đạo chuyển dịch của toán học khi mạng thực hiện suy luận qua từng token.",

    summary_flow: "Trật tự này ráp nối chặt chẽ nguyên nhân - kết quả: Lý thuyết đi trước, bị kìm hãm → Hiểu bản chất dữ liệu → Đột phá phần cứng giải phóng lý thuyết → Hình thành quy tắc thiết kế kiến trúc mạng hiện tại.",
    weights: "Trọng số",
    bias: "Định thiên (Bias)",
  },
  en: {
    title: "History & Geometric View of Deep Learning",
    subtitle: "The evolution from mathematical theories to modern neural network architectures.",
    langSwitch: "Tiếng Việt",
    toc: "Table of Contents",
    
    // Window 1: Winter
    w1_title: "1. DAWN & AI WINTER (Before 1980s)",
    w1_time: "Before 1980s",
    w1_text_title: "The Collapse of Perceptron",
    w1_text_content: "In 1957, Frank Rosenblatt published the Perceptron—a linear classification model learning from data. AGI expectations exploded. In 1969, Marvin Minsky and Seymour Papert published the book Perceptrons, mathematically proving that a single-layer model cannot solve the most basic non-linear function: the XOR logic gate. This verdict cut off all research funding, triggering the first \"AI Winter\" that lasted for over a decade.",
    w1_image_caption: "Single-layer Perceptron schematic: Inputs xi, linear combination ∑ wixi + b passed through a Heaviside step function yielding binary output. Diagram shows that the decision boundary must be a straight hyperplane.",
    w1_interactive_title: "Helpless Against XOR",
    w1_interactive_desc: "2D coordinate space containing 4 XOR data points: (0,0) → 0, (1,1) → 0, (0,1) → 1, (1,0) → 1. Interaction: User controls a line (representing the Perceptron's linear decision boundary). Experience: No matter how you rotate or translate the line, it is impossible to separate the label-0 points from label-1 points.",
    
    // Window 2: UAT
    w2_title: "2. UNIVERSAL APPROXIMATION THEOREM (1989)",
    w2_time: "1989 - 1991",
    w2_text_title: "The Defense of Functional Analysis",
    w2_text_content: "In 1989, George Cybenko dispelled skepticism by proving the Universal Approximation Theorem (UAT) for Sigmoid activation functions. The proof rests on functional analysis and contradiction: if a continuous function is beyond reach, by Hahn-Banach, a non-empty orthogonal measure μ must exist perpendicular to all neurons. Cybenko proved this measure must be zero, meaning neural networks are dense in the continuous function space. In 1991, Kurt Hornik generalized the theorem: the power lies not in Sigmoid itself, but in the multi-layer non-linear architecture.",
    w2_math_desc: "Universal approximation formula with one hidden layer (width N → ∞), where σ is a non-linear, monotonically increasing, and bounded activation function.",
    w2_interactive_title: "Riemann Sum Approximation (Sigmoid Pulse Stitching)",
    w2_interactive_desc: "Graph showcasing a complex continuous function f(x) and an approximation constructed from the difference of 2 Sigmoid functions. Interaction: Drag the w (weight) slider to sharpen the Sigmoid slope into a vertical step, creating a finite-width pulse function. Increase the neuron count N to stack these pulses together, fitting the target curve just like a Riemann integral.",
    w2_slider_w: "Slope (w):",
    w2_slider_n: "Neuron Count (N):",
    w2_legend_approx: "Solid line: UAT approximation of",
    w2_legend_approx_tail: "(using Mafs).",
    w2_legend_target: "Gray line: Target continuous function",
    w2_legend_slope_desc: "Adjusting the slope w sharpens Sigmoids into step functions.",

    // Window 3: Manifold
    w3_title: "3. THE MANIFOLD HYPOTHESIS (Early 2000s)",
    w3_time: "Early 2000s",
    w3_text_title: "The Nature of Real-World Data",
    w3_text_content: "In 2000, non-linear dimensionality reduction research (Isomap, LLE) formulated the Manifold Hypothesis. Raw data lies in high-dimensional ambient space, but the actual information is restricted to low degrees of freedom, concentrated on an embedded, crumpled, and folded geometric structure called a Manifold.",
    w3_image_caption: "Crumpled Paper: Visualizing a Swiss Roll data structure in 3D. Points of different classes intertwine when measured using standard Euclidean distance, representing space entanglement before unraveling.",
    w3_interactive_title: "Disentanglement (Geometric Untangling)",
    w3_interactive_desc: "Dynamic 3D model of a rolled manifold. Interaction: Click \"Run Hidden Layers\". Experience: Simulation shows the action of weight matrix W (rotation, scaling) combined with non-linear activations (folding). Layer by layer, the 3D spiral is flattened into a 2D plane, completely separating the two classes.",
    w3_btn_run: "Run Hidden Layers",
    w3_btn_reset: "Reset",
    w3_status_tangled: "Original Space (Entangled)",
    w3_status_untangled: "Hidden Space (Successfully Untangled)",
    w3_layer_input: "Layer 0 (Input)",
    w3_layer_output: "Layer 4 (Output)",

    // Window 4: AlexNet
    w4_title: "4. ALEXNET BREAKTHROUGH (2012)",
    w4_time: "2012",
    w4_text_title: "Empirical Success Overcomes Bounded Theory",
    w4_text_content: "In 2012, Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton published AlexNet at the ImageNet competition, crushing traditional computer vision algorithms. The Deep CNN idea existed since the 1990s but was historically unfeasible. AlexNet succeeded via three practical steps: leveraging parallel computing on GPUs (NVIDIA GTX 580), utilizing the massive ImageNet dataset, and replacing Sigmoid with ReLU (max(0, x)) to bypass the Vanishing Gradient barrier. The Deep Learning era was officially unleashed.",
    w4_image_caption: "AlexNet architecture: 5 convolutional layers and 3 fully connected layers. Visualizing how early layers extract low-level geometric features (edges, corners), intermediate layers build complex structures (textures, parts), and final layers output class probabilities.",

    // Window 5: SAE / Modern Era
    w5_title: "5. THE ERA OF TRANSPARENCY (Present)",
    w5_time: "Present",
    w5_text_title: "Superposition & Space Overlapping",
    w5_text_content: "Modern large architectures (Transformers) face efficiency limits: the number of real concepts far exceeds physical neurons (d_model). Networks resolve this via Superposition: compressing millions of concepts into non-orthogonal vector directions in hidden space. A single neuron responds to multiple unrelated concepts (Polysemantic), turning the model into a \"black box\". In 2024–2026, Anthropic and OpenAI decoded this by attaching Sparse Autoencoders (SAE). SAE expands the compressed space 100-fold combined with an L1 sparsity penalty, flattening manifold wrinkles to isolate distinct concepts explicitly (Mechanistic Interpretability).",
    w5_math_desc: "Sparse Basis Representation: Formula decomposing hidden state x via SAE. Feature space M >> d_model but activation vector f(x) is extremely sparse.",
    w5_image_caption: "Concept Manifold Map: Visualizing features extracted by SAE. Chart points to clean concept vectors after untangling (security bug axis, sarcasm axis, facial expression axis), displaying semantic trajectories during token inference.",

    summary_flow: "This sequence connects cause and effect: Theory precedes, held back → Understanding data nature → Hardware breakthrough unleashes theory → Modern network architecture design rules formed.",
    weights: "Weights",
    bias: "Bias",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("vi");

  useEffect(() => {
    const saved = localStorage.getItem("lang") as Language;
    if (saved === "vi" || saved === "en") {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("lang", lang);
  };

  const t = (key: string): string => {
    const section = translations[language];
    return (section as any)[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
