const QUESTIONS_DATA = [
    // ================= BỘ 1 (45 CÂU) =================
    {
        id: 1,
        source: "Bộ 1",
        question: "Chức năng cơ bản của tâm lí đối với hoạt động của con người là gì?",
        options: [
            "Giúp cơ thể tự động phản ứng không thông qua bộ não.",
            "Thay thế hoàn toàn cho các phản xạ không điều kiện.",
            "Định hướng, điều khiển và điều chỉnh hoạt động.",
            "Triệt tiêu các rung cảm và cảm xúc cá nhân."
        ],
        answer: 2,
        explanation: "Tâm lí giúp con người xác định mục đích, động cơ (định hướng), lập kế hoạch và thực hiện hành động (điều khiển), đồng thời kiểm tra, uốn nắn hành vi cho phù hợp với thực tiễn và mục tiêu đề ra (điều chỉnh)."
    },
    {
        id: 2,
        source: "Bộ 1",
        question: "Chủ nghĩa duy vật biện chứng khẳng định bản chất tâm lí người là gì?",
        options: [
            "Sự bộc lộ các bản năng sinh học bẩm sinh của bộ não.",
            "Sản phẩm tinh thần thuần túy do bộ não tự tiết ra.",
            "Sự tái hiện thụ động thế giới vật chất vào các giác quan.",
            "Sự phản ánh hiện thực khách quan vào não người thông qua chủ thể."
        ],
        answer: 3,
        explanation: "Tâm lí người không phải do não tự tiết ra mà là hình ảnh chủ quan của thế giới khách quan; nó có nguồn gốc từ hiện thực khách quan, được phản ánh thông qua lăng kính chủ quan (kinh nghiệm, nhu cầu, thái độ) của mỗi cá nhân."
    },
    {
        id: 3,
        source: "Bộ 1",
        question: "Điểm khác biệt căn bản của phản ánh tâm lí người so với các loại phản ánh khác là gì?",
        options: [
            "Mang tính chủ thể, tạo ra hình ảnh tâm lí sinh động và sáng tạo.",
            "Chỉ xuất hiện khi có tác động trực tiếp của hệ thống tín hiệu thứ nhất.",
            "Luôn để lại dấu vết vật lí rõ ràng trên bề mặt cơ quan tác động.",
            "Diễn ra một cách máy móc theo đúng quy luật cơ học."
        ],
        answer: 0,
        explanation: "Khác với phản ánh cơ học, vật lí hay sinh học đơn thuần, phản ánh tâm lí người mang đậm màu sắc cá nhân (tính chủ thể), biến đổi linh hoạt và có khả năng sáng tạo cái mới."
    },
    {
        id: 4,
        source: "Bộ 1",
        question: "Hiện tượng tâm lí mang tính tương đối ổn định, khó hình thành và khó mất đi, đặc trưng cho cá nhân gọi là gì?",
        options: [
            "Quá trình tâm lí.",
            "Thuộc tính tâm lí.",
            "Xúc cảm tâm lí.",
            "Trạng thái tâm lí."
        ],
        answer: 1,
        explanation: "Các hiện tượng tâm lí chia thành 3 loại: Quá trình tâm lí (diễn biến ngắn, có mở đầu - diễn biến - kết thúc), Trạng thái tâm lí (đi kèm hoạt động, kéo dài hơn quá trình), và Thuộc tính tâm lí (ổn định, bền vững, tạo nên nét riêng của nhân cách như xu hướng, tính cách, khí chất, năng lực)."
    },
    {
        id: 5,
        source: "Bộ 1",
        question: "Vô thức là hiện tượng tâm lí ở tầng bậc nào dưới đây?",
        options: [
            "Tầng bậc chưa ý thức, nơi mà ý thức không thực hiện chức năng của mình.",
            "Tầng bậc ý thức nhóm và ý thức tập thể, nơi mà ý thức thực hiện chức năng của mình.",
            "Tầng bậc mà ở đó ý thức đang hoạt động căng thẳng.",
            "Tầng bậc cao nhất của tự ý thức, nơi mà ý thức thực hiện chức năng của mình."
        ],
        answer: 0,
        explanation: "Vô thức là những hiện tượng tâm lí tham gia điều khiển hành vi con người ở tầng bậc chưa có sự tham gia của ý thức (bản năng, thói quen tự động hóa, giấc mơ, lỡ lời...)."
    },
    {
        id: 6,
        source: "Bộ 1",
        question: "Hiện tượng một người say rượu nói năng linh tinh, không kiểm soát được hành vi và lời nói của mình phản ánh hiện tượng tâm lí ở cấp độ nào?",
        options: [
            "Cấp độ tự ý thức.",
            "Cấp độ chưa ý thức.",
            "Cấp độ ý thức nhóm.",
            "Cấp độ ý thức tập thể."
        ],
        answer: 1,
        explanation: "Khi say rượu, vỏ não bị ức chế nên ý thức mất khả năng kiểm soát và điều chỉnh hành vi, lời nói. Đây là biểu hiện của cấp độ chưa ý thức (vô thức)."
    },
    {
        id: 7,
        source: "Bộ 1",
        question: "Khi đang đi trên đường, người tham gia giao thông đột ngột chú ý đến tiếng còi hú dồn dập của xe chữa cháy phát ra từ phía sau. Đây là ví dụ về loại chú ý nào?",
        options: [
            "Chú ý trước khi có chủ định.",
            "Chú ý không chủ định.",
            "Chú ý sau khi có chủ định.",
            "Chú ý có chủ định."
        ],
        answer: 1,
        explanation: "Chú ý không chủ định là loại chú ý không có mục đích tự giác, không cần sự nỗ lực của ý chí mà nảy sinh do tác động đột ngột, cường độ mạnh hoặc mới lạ của kích thích bên ngoài (tiếng còi hú)."
    },
    {
        id: 8,
        source: "Bộ 1",
        question: "Khả năng duy trì chú ý lâu dài vào một hay một số đối tượng của hoạt động thể hiện thuộc tính nào của chú ý?",
        options: [
            "Sự di chuyển chú ý.",
            "Sự phân phối chú ý.",
            "Sự bền vững của chú ý.",
            "Sức tập trung của chú ý."
        ],
        answer: 2,
        explanation: "Sự bền vững của chú ý là khả năng duy trì lâu dài chú ý vào một hay một số đối tượng nhất định trong suốt quá trình hoạt động."
    },
    {
        id: 9,
        source: "Bộ 1",
        question: "Cảm giác là quá trình tâm lí phản ánh...",
        options: [
            "riêng lẻ từng thuộc tính của sự vật hiện tượng khi chúng đang trực tiếp tác động vào các giác quan của ta.",
            "riêng lẻ các thuộc tính bản chất của đối tượng khi chúng đang trực tiếp tác động vào các giác quan của ta.",
            "riêng lẻ các thuộc tính tâm lí thể hiện thái độ đối với hiện thực khách quan.",
            "riêng lẻ các thuộc tính bản chất bên trong của đối tượng khi chúng đang trực tiếp tác động vào các giác quan của ta."
        ],
        answer: 0,
        explanation: "Cảm giác là mức độ thấp nhất của nhận thức cảm tính, chỉ phản ánh từng thuộc tính bề ngoài riêng lẻ (màu sắc, âm thanh, mùi vị...) khi sự vật đang trực tiếp tác động vào giác quan."
    },
    {
        id: 10,
        source: "Bộ 1",
        question: "Tri giác là quá trình tâm lí phản ánh một cách...",
        options: [
            "trọn vẹn từng thuộc tính của sự vật hiện tượng khi chúng đang trực tiếp tác động vào các giác quan của ta.",
            "trọn vẹn các thuộc tính của sự vật, hiện tượng khi chúng đang trực tiếp tác động vào các giác quan của ta.",
            "trọn vẹn các thuộc tính bản chất của đối tượng khi chúng đang trực tiếp tác động vào các giác quan của ta.",
            "trọn vẹn các thuộc tính bản chất thể hiện thái độ đối với hiện thực khách quan."
        ],
        answer: 1,
        explanation: "Khác với cảm giác (phản ánh riêng lẻ), tri giác phản ánh một cách trọn vẹn tất cả các thuộc tính bề ngoài của sự vật, hiện tượng, tạo nên một hình ảnh hoàn chỉnh về sự vật."
    },
    {
        id: 11,
        source: "Bộ 1",
        question: "Sau khi ăn kẹo ngọt xong rồi ăn quả đu đủ, ta cảm thấy đu đủ bớt ngọt hơn so với bình thường. Hiện tượng này biểu hiện quy luật nào của cảm giác?",
        options: [
            "Quy luật tương phản.",
            "Quy luật ngưỡng cảm giác phía dưới.",
            "Quy luật về sự tác động qua lại giữa các giác quan.",
            "Quy luật di chuyển cảm giác."
        ],
        answer: 0,
        explanation: "Quy luật tương phản (tương phản nối tiếp) là sự thay đổi cường độ hoặc chất lượng của cảm giác dưới ảnh hưởng của một kích thích cùng loại diễn ra trước đó. Vị ngọt gắt của kẹo làm giảm cảm nhận vị ngọt của đu đủ ăn ngay sau đó."
    },
    {
        id: 12,
        source: "Bộ 1",
        question: "Câu thơ “Người buồn cảnh có vui đâu bao giờ” biểu hiện quy luật nào của tri giác?",
        options: [
            "Quy luật tính ổn định.",
            "Quy luật tính đối tượng.",
            "Quy luật ảo ảnh.",
            "Quy luật tổng giác."
        ],
        answer: 3,
        explanation: "Quy luật tổng giác khẳng định tri giác không chỉ phụ thuộc vào vật kích thích mà còn phụ thuộc vào nội dung đời sống tâm lí của chủ thể (tâm trạng, kinh nghiệm, hứng thú). Tâm trạng buồn khiến con người nhìn cảnh vật cũng nhuốm màu u buồn."
    },
    {
        id: 13,
        source: "Bộ 1",
        question: "Tư duy là một quá trình tâm lí phản ánh yếu tố nào?",
        options: [
            "Các thuộc tính bản chất, các hình ảnh trực quan về thế giới khách quan đã trải qua trong quá khứ.",
            "Các thuộc tính bản chất, các trạng thái cảm xúc của chủ thể khi phản ánh sự vật hiện tượng.",
            "Các thuộc tính riêng lẻ, những mối liên hệ và quan hệ bề ngoài thể hiện bản chất của sự vật hiện tượng.",
            "Các thuộc tính bản chất, những mối liên hệ và quan hệ bên trong có tính quy luật của sự vật hiện tượng."
        ],
        answer: 3,
        explanation: "Tư duy thuộc giai đoạn nhận thức lí tính, vượt qua giới hạn trực quan bề ngoài để nắm bắt bản chất và các mối liên hệ mang tính quy luật bên trong sự vật mà cảm giác, tri giác không nhận biết được."
    },
    {
        id: 14,
        source: "Bộ 1",
        question: "Thao tác tư duy nào dùng trí óc để phân chia đối tượng nhận thức thành các bộ phận, thuộc tính để nghiên cứu sâu hơn?",
        options: [
            "Tổng hợp.",
            "Khái quát hóa.",
            "Phân tích.",
            "So sánh."
        ],
        answer: 2,
        explanation: "Phân tích là thao tác dùng trí óc để tách đối tượng nhận thức thành các bộ phận, các mặt, các thuộc tính khác nhau nhằm xem xét chúng một cách sâu sắc và chi tiết hơn."
    },
    {
        id: 15,
        source: "Bộ 1",
        question: "Loại tưởng tượng tạo ra những hình ảnh mới một cách độc lập, có giá trị cao đối với xã hội và chưa từng có trước đó là...",
        options: [
            "Tưởng tượng sáng tạo.",
            "Tưởng tượng tích cực.",
            "Tưởng tượng tái tạo.",
            "Tưởng tượng tiêu cực."
        ],
        answer: 0,
        explanation: "Tưởng tượng sáng tạo là quá trình xây dựng nên những hình ảnh hoàn toàn mới mẻ, độc lập, có giá trị đối với cá nhân và xã hội (ví dụ: sáng chế kỹ thuật, sáng tác nghệ thuật)."
    },
    {
        id: 16,
        source: "Bộ 1",
        question: "Hiện tượng một người không thể tự nhớ lại đối tượng, nhưng khi trực tiếp tri giác lại đối tượng đó thì mới nhận ra là mức độ quên nào?",
        options: [
            "Quên cục bộ.",
            "Quên hoàn toàn.",
            "Quên vĩnh viễn.",
            "Quên do tổn thương não."
        ],
        answer: 0,
        explanation: "Quên có 3 mức độ: Quên hoàn toàn (không nhớ lại, cũng không nhận lại được), Quên cục bộ (không nhớ lại được nhưng nhận lại được khi gặp lại đối tượng), và Quên tạm thời (trong một lúc nhất định không nhớ ra, sau đó lại nhớ được)."
    },
    {
        id: 17,
        source: "Bộ 1",
        question: "Tình cảm được hình thành từ yếu tố nào?",
        options: [
            "Các cảm giác đơn lẻ.",
            "Các phản xạ không điều kiện.",
            "Các hành động tư duy.",
            "Các xúc cảm cùng loại."
        ],
        answer: 3,
        explanation: "Tình cảm được hình thành do quá trình tổng hợp hóa, động hình hóa và khái quát hóa các xúc cảm cùng loại mà tạo thành."
    },
    {
        id: 18,
        source: "Bộ 1",
        question: "Đặc điểm nào của tình cảm biểu hiện qua việc phản ánh chính xác nội tâm thực sự của con người, ngay cả khi người đó cố che giấu?",
        options: [
            "Tính nhận thức.",
            "Tính chân thực.",
            "Tính ổn định.",
            "Tính đối cực."
        ],
        answer: 1,
        explanation: "Tính chân thực của tình cảm thể hiện ở chỗ tình cảm phản ánh chính xác nội tâm thực sự của con người, dù người đó có cố tình ngụy trang hay che giấu bằng hành vi, lời nói giả tạo bên ngoài."
    },
    {
        id: 19,
        source: "Bộ 1",
        question: "Câu tục ngữ “Một con ngựa đau cả tàu bỏ cỏ” phản ánh quy luật nào của đời sống tình cảm?",
        options: [
            "Quy luật tương phản.",
            "Quy luật lây lan.",
            "Quy luật di chuyển.",
            "Quy luật thích ứng."
        ],
        answer: 1,
        explanation: "Quy luật lây lan cho thấy xúc cảm, tình cảm của người này có thể truyền sang người khác (vui lây, buồn lây, đồng cảm). Câu tục ngữ thể hiện sự cảm thông, sẻ chia sâu sắc trong tập thể."
    },
    {
        id: 20,
        source: "Bộ 1",
        question: "Câu thành ngữ “Giận cá chém thớt” là biểu hiện của quy luật tình cảm nào?",
        options: [
            "Quy luật lây lan.",
            "Quy luật di chuyển.",
            "Quy luật thích ứng.",
            "Quy luật pha trộn."
        ],
        answer: 1,
        explanation: "Quy luật di chuyển là hiện tượng xúc cảm, tình cảm có thể di chuyển từ đối tượng này sang một đối tượng khác có liên quan hoặc không liên quan (giận người này nhưng lại trút giận sang người hoặc vật khác)."
    },
    {
        id: 21,
        source: "Bộ 1",
        question: "Khái niệm nhân cách được hiểu là gì?",
        options: [
            "Tổ hợp các đặc điểm sinh học bẩm sinh và các đặc điểm xã hội của con người.",
            "Toàn bộ các phản ứng sinh lí của bộ não và hệ thần kinh của con người trước môi trường.",
            "Tổ hợp những đặc điểm, thuộc tính tâm lí, biểu hiện bản sắc và giá trị xã hội của con người.",
            "Toàn bộ trạng thái tâm lí và thuộc tính tâm lí diễn ra trong cuộc sống hàng ngày."
        ],
        answer: 2,
        explanation: "Nhân cách không phải là tổng số các đặc điểm sinh học mà là tổ hợp những đặc điểm, thuộc tính tâm lí ổn định của cá nhân, quy định giá trị xã hội và hành vi xã hội của người đó."
    },
    {
        id: 22,
        source: "Bộ 1",
        question: "Nhu cầu của con người là gì?",
        options: [
            "Hệ thống các phản ứng bản năng mang tính di truyền giúp cơ thể thích ứng với môi trường.",
            "Những đòi hỏi tất yếu mà con người thấy cần được thỏa mãn để tồn tại và phát triển.",
            "Những rung động diễn ra trong thời gian ngắn, phản ánh những sự kiện có liên quan đến cuộc sống cá nhân.",
            "Tổ hợp những thuộc tính tâm lý độc đáo của cá nhân phù hợp với yêu cầu của một hoạt động nhất định."
        ],
        answer: 1,
        explanation: "Nhu cầu là sự đòi hỏi tất yếu (về vật chất hoặc tinh thần) mà con người cảm thấy cần được đáp ứng để duy trì sự tồn tại và phát triển của bản thân."
    },
    {
        id: 23,
        source: "Bộ 1",
        question: "Hệ thống các quan điểm về tự nhiên, xã hội và bản thân, xác định phương châm hành động của con người gọi là gì?",
        options: [
            "Lí tưởng.",
            "Khí chất.",
            "Tính cách.",
            "Thế giới quan."
        ],
        answer: 3,
        explanation: "Thế giới quan là hệ thống các quan điểm của con người về tự nhiên, xã hội và bản thân, giữ vai trò định hướng nhận thức và xác định phương châm hành động của cá nhân."
    },
    {
        id: 24,
        source: "Bộ 1",
        question: "Kiểu khí chất nào có đặc điểm phản ứng nhanh, hoạt bát, dễ thích nghi nhưng tình cảm thiếu bền vững?",
        options: [
            "Bình thản.",
            "Ưu tư.",
            "Nóng nảy.",
            "Hăng hái."
        ],
        answer: 3,
        explanation: "Người có kiểu khí chất hăng hái (linh hoạt) có thần kinh mạnh, cân bằng, linh hoạt nên rất hoạt bát, vui vẻ, dễ thích nghi với môi trường mới nhưng cảm xúc dễ nảy sinh và cũng dễ thay đổi."
    },
    {
        id: 25,
        source: "Bộ 1",
        question: "Khả năng đạt đến đỉnh cao kiệt xuất, hoàn chỉnh nhất trong một hay nhiều lĩnh vực biểu thị cho mức độ phát triển năng lực nào?",
        options: [
            "Năng lực.",
            "Tài năng.",
            "Kỹ năng.",
            "Thiên tài."
        ],
        answer: 3,
        explanation: "Năng lực phát triển theo 3 mức độ tăng dần: Năng lực (hoàn thành có kết quả một hoạt động) -> Tài năng (hoàn thành sáng tạo, xuất sắc) -> Thiên tài (đạt đỉnh cao kiệt xuất, tạo ra bước ngoặt lịch sử trong một hay nhiều lĩnh vực)."
    },
    {
        id: 26,
        source: "Bộ 1",
        question: "Bản chất của hoạt động học được phân biệt với các hoạt động khác của con người ở đặc điểm cốt lõi nào?",
        options: [
            "Hoạt động học diễn ra một cách tự phát thông qua việc thực hiện các nhu cầu sinh hoạt hằng ngày.",
            "Hoạt động học chỉ giúp con người tích lũy những kinh nghiệm cảm tính rời rạc, không hệ thống.",
            "Hoạt động học hướng vào làm thay đổi và phát triển chính chủ thể của bản thân hoạt động đó.",
            "Hoạt động học hướng vào việc cải tạo thế giới tự nhiên để tạo ra các sản phẩm vật chất mới."
        ],
        answer: 2,
        explanation: "Nếu lao động hướng vào làm biến đổi đối tượng bên ngoài để tạo ra sản phẩm, thì mục đích của hoạt động học là chiếm lĩnh tri thức, kỹ năng để làm biến đổi và phát triển chính bản thân người học."
    },
    {
        id: 27,
        source: "Bộ 1",
        question: "Điểm khác biệt cơ bản giữa “kỹ năng” và “kỹ xảo” trong hoạt động học tập của học sinh là gì?",
        options: [
            "Kỹ năng dựa trên cơ sở lý thuyết để giải quyết nhiệm vụ mới, còn kỹ xảo là hành động đã được tự động hóa nhờ luyện tập.",
            "Kỹ năng chỉ hình thành qua kinh nghiệm đời sống, còn kỹ xảo chỉ được hình thành thông qua giảng dạy lý thuyết.",
            "Kỹ năng là hành động tự động hóa nhờ luyện tập, còn kỹ xảo là khả năng vận dụng kiến thức giải quyết nhiệm vụ mới.",
            "Kỹ năng không có sự tham gia của ý thức, còn kỹ xảo luôn đòi hỏi sự kiểm soát chặt chẽ bằng thị giác và ý thức."
        ],
        answer: 0,
        explanation: "Kỹ năng là khả năng vận dụng kiến thức (lí thuyết) vào thực tiễn để giải quyết nhiệm vụ mới (cần sự kiểm soát của ý thức). Khi kỹ năng được luyện tập lặp đi lặp lại đến mức thuần thục, tự động hóa không cần ý thức kiểm soát trực tiếp từng động tác thì trở thành kỹ xảo."
    },
    {
        id: 28,
        source: "Bộ 1",
        question: "Để hình thành kỹ xảo đánh máy chữ bằng mười ngón cho học sinh một cách hiệu quả, giáo viên Tin học cần tổ chức quá trình luyện tập theo trình tự hợp lý nào?",
        options: [
            "Giúp học sinh hiểu biện pháp và quy tắc đặt ngón -> Luyện tập có kiểm soát -> Tự động hóa động tác.",
            "Che kín bàn phím ngay trong buổi học đầu tiên để ép buộc học sinh hình thành cảm giác vận động.",
            "Cho học sinh gõ tự do tốc độ cao ngay từ đầu rồi mới giải thích quy tắc đặt ngón tay.",
            "Yêu cầu học sinh học thuộc lòng sơ đồ bàn phím -> Kiểm tra tốc độ -> Bỏ qua bước luyện tập thực hành."
        ],
        answer: 0,
        explanation: "Quá trình hình thành kỹ xảo tuân theo các giai đoạn chuẩn xác: Trước tiên người học phải nắm vững quy tắc, cách thức hành động (giai đoạn nhận thức) -> luyện tập có sự kiểm soát chặt chẽ của ý thức -> luyện tập củng cố để đạt tới sự tự động hóa."
    },
    {
        id: 29,
        source: "Bộ 1",
        question: "Khi dạy khái niệm diện tích hình tam giác cho học sinh, giáo viên hướng dẫn học sinh cắt ghép giấy màu (hành động vật chất), sau đó viết công thức S = 1/2 ah (mô hình hóa) và cuối cùng yêu cầu học sinh tính nhẩm diện tích các mảnh đất thực tế. Cách tổ chức này tuân thủ nguyên tắc nào?",
        options: [
            "Chuyển trực tiếp từ việc học thuộc lòng định nghĩa sang luyện tập kỹ xảo tự động hóa.",
            "Dẫn dắt học sinh đi qua các giai đoạn hành động từ vật chất đến mã hóa và tinh thần.",
            "Sử dụng duy nhất mô hình gần giống vật thật để thay thế hoàn toàn tư duy trừu tượng.",
            "Tách rời giai đoạn chiếm lĩnh mối quan hệ tổng quát khỏi việc giải quyết các trường hợp cụ thể."
        ],
        answer: 1,
        explanation: "Theo lí thuyết hình thành hành động trí tuệ theo giai đoạn (P.Ia. Galperin), quá trình nhận thức của học sinh đi từ hành động trực tiếp trên đồ vật thật/vật chất (cắt ghép giấy) -> hành động với lời nói, kí hiệu, mô hình (công thức) -> hành động rút gọn trong đầu (tính nhẩm tinh thần)."
    },
    {
        id: 30,
        source: "Bộ 1",
        question: "Nhằm phát triển óc tưởng tượng sáng tạo cho học sinh trong các môn học sáng tác, giáo viên nên áp dụng biện pháp nào?",
        options: [
            "Yêu cầu học sinh tập trung ghi nhớ máy móc các chi tiết trong tác phẩm để tái thiết lập lại kinh nghiệm cũ.",
            "Yêu cầu học sinh làm theo các khuôn mẫu sẵn có để đảm bảo tính chuẩn xác và an toàn của sản phẩm.",
            "Gợi mở tình huống có vấn đề, khuyến khích học sinh tự xây dựng các hình ảnh mới độc đáo.",
            "Cho phép học sinh áp dụng duy nhất thủ pháp loại suy cơ học để mô phỏng chính xác các đối tượng có thực trong đời sống."
        ],
        answer: 2,
        explanation: "Tưởng tượng sáng tạo chỉ nảy sinh khi gặp hoàn cảnh có vấn đề đòi hỏi phải tìm tòi cái mới. Việc gợi mở vấn đề và tôn trọng sự độc đáo giúp kích thích tư duy sáng tạo thay vì rập khuôn máy móc."
    },
    {
        id: 31,
        source: "Bộ 1",
        question: "Trẻ nhỏ thường có thái độ háo hức, ở trạng thái sẵn sàng đón chờ mẹ đi chợ về để được nhận quà. Đây là biểu hiện của hiện tượng tâm lý nào?",
        options: [
            "Xúc cảm bộc phát.",
            "Vô thức bản năng.",
            "Hiện tượng tâm thế.",
            "Kỹ xảo vận động."
        ],
        answer: 2,
        explanation: "Tâm thế là trạng thái tâm lí chuẩn bị sẵn sàng của chủ thể hướng tới một hoạt động hay một sự kiện sắp diễn ra dựa trên kinh nghiệm trước đó."
    },
    {
        id: 32,
        source: "Bộ 1",
        question: "Quy luật về tính mềm dẻo và khả năng bù trừ trong sự phát triển tâm lý trẻ em biểu hiện ở đặc điểm nào?",
        options: [
            "Khi một chức năng tâm lý hay sinh lý yếu đi, chức năng khác sẽ phát triển mạnh hơn để bù đắp.",
            "Các trạng thái tâm lý rời rạc dần chuyển hóa thành những nét nhân cách ổn định, trọn vẹn.",
            "Tâm lý trẻ em phát triển tuân theo quy luật sinh học tự nhiên, không phụ thuộc tác động bên ngoài.",
            "Các chức năng tâm lý phát triển đồng đều nhau ở mọi giai đoạn lứa tuổi của cá nhân."
        ],
        answer: 0,
        explanation: "Tính mềm dẻo và khả năng bù trừ cho thấy hệ thần kinh và tâm lí trẻ em có khả năng thích nghi cao: nếu một chức năng bị khiếm khuyết (ví dụ: khiếm thị), các chức năng khác (thính giác, xúc giác, trí nhớ) sẽ phát triển mạnh mẽ để bù đắp."
    },
    {
        id: 33,
        source: "Bộ 1",
        question: "Nguyên nhân cốt lõi dẫn đến sự xung đột trong giao tiếp giữa học sinh THCS với người lớn là gì?",
        options: [
            "Người lớn vẫn duy trì kiểu quan hệ áp đặt như với trẻ nhỏ, mâu thuẫn với cảm giác trưởng thành của các em.",
            "Hoạt động học tập ở bậc THCS quá nặng nề khiến các em luôn rơi vào trạng thái căng thẳng thần kinh kéo dài.",
            "Các em chịu sự chi phối hoàn toàn bởi nhóm bạn tự phát nên có tính chống đối mọi quy định của gia đình.",
            "Học sinh THCS có sự suy giảm đột ngột về năng lực tư duy logic nên không hiểu được yêu cầu của người lớn."
        ],
        answer: 0,
        explanation: "Nét đặc trưng nhất của tuổi thiếu niên (THCS) là 'cảm giác mình đã là người lớn'. Khi cha mẹ, thầy cô vẫn đối xử, áp đặt như với trẻ con sẽ gây ra mâu thuẫn gay gắt và phản ứng chống đối."
    },
    {
        id: 34,
        source: "Bộ 1",
        question: "Khi giáo viên đặt câu hỏi bất ngờ trên lớp, một nam sinh lớp 8 thường trả lời ngập ngừng, câu cú cộc lốc, nhát gừng dù rất nắm được bài. Nguyên nhân tâm sinh lý trực tiếp của hiện tượng này là gì?",
        options: [
            "Khả năng tư duy trừu tượng của học sinh THCS chưa phát triển nên không thể diễn đạt ý nghĩ.",
            "Vốn từ vựng của học sinh THCS bị thu hẹp lại do sự thay đổi đột ngột về môi trường học tập.",
            "Phản xạ có điều kiện với tín hiệu trực tiếp hình thành nhanh hơn phản xạ với tín hiệu từ ngữ.",
            "Học sinh THCS có tâm lý cố tình che giấu kiến thức trước tập thể để tỏ ra mình là người lớn."
        ],
        answer: 2,
        explanation: "Ở tuổi thiếu niên (dậy thì), hoạt động thần kinh cấp cao có sự mất cân đối tạm thời: hưng phấn mạnh hơn ức chế, và hệ thống tín hiệu thứ nhất (trực tiếp) chiếm ưu thế hơn hệ thống tín hiệu thứ hai (ngôn ngữ), khiến ngôn ngữ của các em đôi khi bị lúng túng, cộc lốc khi xúc động hoặc bất ngờ."
    },
    {
        id: 35,
        source: "Bộ 1",
        question: "Khi bị cha mẹ mắng mỏ và cấm đoán kết bạn, em M (14 tuổi) có xu hướng xa lánh gia đình, tìm đến nhóm bạn thân để tâm sự mọi chuyện thầm kín và chịu ảnh hưởng sâu sắc từ nhóm bạn này. Hiện tượng này phản ánh quy luật giao tiếp nào của tuổi thiếu niên?",
        options: [
            "Tình bạn của thiếu niên chỉ dựa trên lợi ích vật chất nhất thời chứ chưa có sự chia sẻ nội tâm.",
            "Giao tiếp với người lớn càng gặp trục trặc thì nhu cầu giao tiếp và ảnh hưởng từ bạn bè càng lớn.",
            "Phạm vi giao tiếp của thiếu niên ngày càng mở rộng không giới hạn và thiếu tính chọn lọc cá nhân.",
            "Thiếu niên luôn coi trọng ý kiến đánh giá của người lớn hơn sự công nhận từ tập thể bạn cùng tuổi."
        ],
        answer: 1,
        explanation: "Ở tuổi thiếu niên, giao tiếp với bạn bè trở thành hoạt động chủ đạo. Nếu quan hệ với cha mẹ căng thẳng, thiếu sự thấu hiểu, các em sẽ càng tìm kiếm sự bù đắp, đồng cảm từ nhóm bạn và chịu sự chi phối mạnh mẽ của bạn bè."
    },
    {
        id: 36,
        source: "Bộ 1",
        question: "Theo Tâm lý học lứa tuổi, đâu là điểm khác biệt cơ bản trong hoạt động học tập của học sinh THPT so với học sinh THCS?",
        options: [
            "Chuyển từ việc tiếp thu kiến thức rời rạc sang nghiên cứu hệ thống các cơ sở khoa học phân môn.",
            "Bắt đầu hình thành thái độ phân hóa rõ rệt giữa các môn học yêu thích và môn học không yêu thích.",
            "Hoạt động học tập bắt đầu có sự thay đổi về hình thức tổ chức và phong cách giảng dạy của giáo viên.",
            "Đòi hỏi cao về tính năng động, độc lập và gắn liền trực tiếp với khuynh hướng lựa chọn nghề nghiệp."
        ],
        answer: 3,
        explanation: "Học sinh THPT (tuổi đầu thanh niên) đứng trước ngưỡng cửa cuộc đời nên hoạt động học tập mang tính tự giác, độc lập trí tuệ cao và có động cơ thực tiễn rõ rệt gắn với việc chọn ngành, chọn nghề tương lai."
    },
    {
        id: 37,
        source: "Bộ 1",
        question: "Khi cần chọn trang phục dạo phố hay bàn về sở thích âm nhạc, em H (học sinh lớp 12) luôn hỏi ý kiến nhóm bạn thân; nhưng khi quyết định chọn trường đại học, em lại lắng nghe và coi trọng lời khuyên của cha mẹ. Hiện tượng này chứng tỏ điều gì?",
        options: [
            "Học sinh THPT chưa có tính độc lập trong tư duy nên luôn dao động trước các quyết định quan trọng.",
            "Thế giới quan của học sinh THPT chưa được hình thành nên các em buộc phải dựa dẫm vào gia đình.",
            "Mối quan hệ với bạn cùng tuổi ở lứa tuổi THPT không còn giữ vai trò quan trọng như ở bậc THCS.",
            "Trong giao tiếp tự do, các em hướng về bạn bè; nhưng với giá trị sống sâu sắc, cha mẹ có ảnh hưởng mạnh hơn."
        ],
        answer: 3,
        explanation: "Học sinh THPT có sự phân định rõ ràng trong định hướng giá trị: với các vấn đề sinh hoạt, thị hiếu, giải trí hằng ngày thì chịu ảnh hưởng của bạn bè; nhưng trước những bước ngoặt lớn và giá trị sống cốt lõi (học vấn, nghề nghiệp, đạo đức), cha mẹ vẫn là điểm tựa tin cậy nhất."
    },
    {
        id: 38,
        source: "Bộ 1",
        question: "Để giúp học sinh THPT khắc phục xu hướng đánh giá bản thân một cách phiến diện, cường điệu hóa, giáo viên chủ nhiệm cần tổ chức hoạt động giáo dục theo hướng nào?",
        options: [
            "Hướng dẫn học sinh kỹ năng tự giáo dục và tổ chức tập thể lớp góp ý, giúp đỡ nhau một cách khách quan.",
            "Hạn chế tổ chức các hoạt động tự đánh giá trong lớp để tránh gây ra sự tự ti hoặc tự cao ở học sinh.",
            "Chỉ tuyên dương những học sinh đạt thành tích xuất sắc và phớt lờ những khuyết điểm của các em khác.",
            "Thường xuyên đưa ra những nhận xét, đánh giá mang tính áp đặt từ phía giáo viên để học sinh tuân theo."
        ],
        answer: 0,
        explanation: "Tự ý thức ở học sinh THPT phát triển mạnh nhưng đôi khi còn chủ quan (tự cao hoặc tự ti). Giáo viên cần giúp các em soi mình vào tấm gương khách quan của tập thể bạn bè và rèn luyện kỹ năng tự đánh giá, tự giáo dục."
    },
    {
        id: 39,
        source: "Bộ 1",
        question: "Một sinh viên sư phạm học thuộc lòng vanh vách tất cả các chuẩn mực đạo đức nghề nghiệp nhưng khi đi thực tập lại thường xuyên đi muộn và thiếu trách nhiệm với học sinh. Hiện tượng này cho thấy sự thiếu hụt yếu tố nào trong cấu trúc hành vi đạo đức?",
        options: [
            "Sinh viên chưa có tri thức đạo đức về các quy định của ngành giáo dục.",
            "Sinh viên chưa được trang bị đầy đủ kỹ xảo vận động trong hoạt động nghề nghiệp.",
            "Tri thức đạo đức chưa chuyển hóa thành niềm tin và động cơ đạo đức bên trong.",
            "Môi trường thực tập sư phạm không có văn bản pháp quy quy định về giờ giấc."
        ],
        answer: 2,
        explanation: "Biết chuẩn mực (tri thức đạo đức) mới chỉ là điều kiện cần. Để có hành vi đạo đức thực sự, tri thức đó phải được biến thành niềm tin đạo đức và động cơ thúc đẩy bên trong."
    },
    {
        id: 40,
        source: "Bộ 1",
        question: "Trong cấu trúc tâm lý của hành vi đạo đức, yếu tố nào giữ vai trò là sức mạnh tinh thần buộc các nhu cầu, ham muốn cá nhân phải phục tùng ý thức đạo đức?",
        options: [
            "Tri thức đạo đức.",
            "Thói quen đạo đức.",
            "Nghị lực đạo đức.",
            "Thiện chí đạo đức."
        ],
        answer: 2,
        explanation: "Nghị lực đạo đức (ý chí đạo đức) là sức mạnh tinh thần giúp con người vượt qua khó khăn, cám dỗ và chế ngự các ham muốn ích kỷ cá nhân để hành động theo đúng chuẩn mực đạo đức."
    },
    {
        id: 41,
        source: "Bộ 1",
        question: "Khi phát hiện một đôi nam nữ học sinh lớp 8 có biểu hiện nảy sinh tình cảm thân thiết trên mức tình bạn thông thường, giáo viên chủ nhiệm nên lựa chọn cách ứng xử sư phạm nào sau đây?",
        options: [
            "Tôn trọng, tế nhị trò chuyện riêng để định hướng các em giữ tình cảm trong sáng và tập trung học tập.",
            "Làm ngơ, không can thiệp vì xem đây là quyền tự do cá nhân và quy luật phát triển tự nhiên của lứa tuổi.",
            "Gặp gỡ gia đình hai bên để yêu cầu phụ huynh kiểm soát chặt chẽ, cấm đoán các em tiếp xúc với nhau.",
            "Phê bình công khai trước toàn trường để răn đe và ngăn chặn kịp thời tình cảm lệch lạc của các em."
        ],
        answer: 0,
        explanation: "Tình cảm khác giới tuổi thiếu niên là tâm lí tự nhiên nhưng rất nhạy cảm và dễ tổn thương lòng tự trọng. Cấm đoán thô bạo hay phê bình công khai sẽ gây phản tác dụng; giáo viên cần tôn trọng, tâm sự riêng tư, tế nhị để định hướng đúng đắn."
    },
    {
        id: 42,
        source: "Bộ 1",
        question: "Đứng trước tình huống một học sinh đột ngột đứng lên phản ứng gay gắt vì cho rằng giáo viên chấm điểm thiếu công bằng, người thầy giáo thể hiện “năng lực khéo léo đối xử sư phạm” bằng cách ứng xử nào sau đây?",
        options: [
            "Tranh luận tay đôi ngay trên bục giảng để chứng minh quyền uy và sự chính xác tuyệt đối của giáo viên.",
            "Lập tức mời học sinh ra khỏi lớp và yêu cầu viết bản kiểm điểm vì thái độ vô lễ với giáo viên.",
            "Cộng thêm điểm cho học sinh ngay lập tức để xoa dịu tình hình và giữ không khí lớp học yên ổn.",
            "Bình tĩnh lắng nghe ý kiến của học sinh, hẹn trao đổi cụ thể sau giờ học và kiểm tra lại bài khách quan."
        ],
        answer: 3,
        explanation: "Sự khéo léo đối xử sư phạm đòi hỏi giáo viên phải làm chủ cảm xúc, tôn trọng nhân cách học sinh, không nóng giận đôi co làm gián đoạn tiết học, đồng thời giải quyết công minh, khách quan sau giờ học."
    },
    {
        id: 43,
        source: "Bộ 1",
        question: "Khi gặp một học sinh cá biệt thường xuyên gây rối, thầy giáo chủ nhiệm không bi quan hay định kiến mà kiên trì tìm hiểu nguyên nhân gia đình, tin tưởng vào khả năng tiến bộ của em và lập kế hoạch giúp đỡ từng bước. Thầy giáo này đang thể hiện rõ năng lực nào?",
        options: [
            "Năng lực vạch dự án phát triển nhân cách học sinh.",
            "Năng lực nghiên cứu khoa học chuyên sâu.",
            "Năng lực nắm vững kỹ thuật dạy học hiện đại.",
            "Năng lực sử dụng phương tiện trực quan trong dạy học."
        ],
        answer: 0,
        explanation: "Năng lực vạch dự án phát triển nhân cách học sinh là khả năng biết dựa vào mục đích giáo dục để hình dung trước cần phải giáo dục cho từng học sinh những phẩm chất nhân cách nào và thiết kế lộ trình tác động phù hợp với từng cá nhân."
    },
    {
        id: 44,
        source: "Bộ 1",
        question: "Năng lực nào của người thầy giáo thể hiện khả năng “thâm nhập” vào thế giới nội tâm của trẻ, dự đoán được thuận lợi và khó khăn của học sinh trong quá trình nhận thức?",
        options: [
            "Năng lực vạch dự án phát triển nhân cách học sinh.",
            "Năng lực khéo léo đối xử sư phạm trong tình huống bất ngờ.",
            "Năng lực tổ chức các hoạt động tập thể ngoài giờ lên lớp.",
            "Năng lực hiểu học sinh trong quá trình dạy học và giáo dục."
        ],
        answer: 3,
        explanation: "Năng lực hiểu học sinh là khả năng thâm nhập vào thế giới nội tâm của trẻ, nắm bắt được đặc điểm tâm lí, trình độ nhận thức cũng như dự đoán trước những thuận lợi, khó khăn của các em khi tiếp thu bài học."
    },
    {
        id: 45,
        source: "Bộ 1",
        question: "Một giáo viên luôn tỏ ra dễ dãi, bỏ qua mọi lỗi vi phạm kỷ luật của học sinh và cho điểm cao một cách vô nguyên tắc để được học sinh yêu quý. Theo tâm lý học nhân cách người thầy giáo, giáo viên này đang tạo ra điều gì?",
        options: [
            "Năng lực khéo léo đối xử sư phạm phù hợp với đặc điểm tâm lý của tập thể lớp.",
            "Uy tín chân chính dựa trên lòng yêu thương và sự tôn trọng nhân cách học sinh.",
            "Năng lực cảm hóa học sinh thông qua tác động trực tiếp về mặt tình cảm và ý chí.",
            "Uy tín giả được hình thành bằng lối sống dễ dãi, vô nguyên tắc và nuông chiều học sinh."
        ],
        answer: 3,
        explanation: "Trong tâm lí học sư phạm, uy tín giả (loại uy tín giả tạo bằng sự dễ dãi, nuông chiều) xuất hiện khi giáo viên hạ thấp yêu cầu, thỏa hiệp vô nguyên tắc để lấy lòng học sinh; điều này làm hại đến sự phát triển nhân cách của người học."
    },

    // ================= BỘ 2 (45 CÂU) =================
    {
        id: 46,
        source: "Bộ 2",
        question: "Căn cứ vào thời gian tồn tại và vị trí tương đối trong nhân cách, hiện tượng tâm lí được chia thành những loại nào?",
        options: [
            "Cảm giác, tri giác và tư duy.",
            "Nhận thức cảm tính, nhận thức lí tính và ý chí.",
            "Ý thức, vô thức và tự ý thức.",
            "Quá trình tâm lí, trạng thái tâm lí và thuộc tính tâm lí."
        ],
        answer: 3,
        explanation: "Dựa trên thời gian tồn tại và vị trí tương đối trong nhân cách, hiện tượng tâm lí chia thành 3 nhóm theo độ bền vững tăng dần: Quá trình tâm lí, Trạng thái tâm lí và Thuộc tính tâm lí."
    },
    {
        id: 47,
        source: "Bộ 2",
        question: "Để giúp học sinh hình thành khái niệm khoa học chuẩn xác, giáo viên cần tổ chức cho các em thực hiện tốt các thao tác tư duy nào?",
        options: [
            "Tăng cường các hình thức tưởng tượng tích cực, mơ mộng và liên tưởng ngẫu nhiên.",
            "Phân tích, tổng hợp, trừu tượng hóa và khái quát hóa những thuộc tính bản chất của đối tượng.",
            "Ghi nhớ máy móc các định nghĩa trong sách giáo khoa và thuộc lòng các bài giải mẫu.",
            "Quan sát các biểu tượng bên ngoài của sự vật hiện tượng mà không cần so sánh hay tổng hợp thông tin."
        ],
        answer: 1,
        explanation: "Hình thành khái niệm khoa học đòi hỏi phải gạt bỏ dấu hiệu bề ngoài, giữ lại dấu hiệu bản chất thông qua phân tích, tổng hợp, trừu tượng hóa và khái quát hóa."
    },
    {
        id: 48,
        source: "Bộ 2",
        question: "Xuất phát từ đặc điểm tính chủ thể của tâm lí người, nhà giáo dục cần tuân thủ yêu cầu nào trong quá trình giảng dạy?",
        options: [
            "Các đặc điểm tâm sinh lí cá biệt của cá nhân là không quan trọng.",
            "Đánh giá học sinh qua điểm số học thuộc lòng.",
            "Áp dụng nguyên tắc sát đối tượng, tôn trọng học sinh.",
            "Áp dụng một phương pháp chung cho mọi học sinh."
        ],
        answer: 2,
        explanation: "Tâm lí người mang tính chủ thể nên cùng một tác động giáo dục nhưng mỗi học sinh có phản ứng khác nhau; nhà giáo dục cần hiểu rõ từng cá nhân và tôn trọng sự khác biệt."
    },
    {
        id: 49,
        source: "Bộ 2",
        question: "Một học sinh lớp 7 có chiều cao tăng vọt nhưng thường xuyên lóng ngóng, hay làm rơi vỡ đồ dùng học tập và dễ mệt mỏi khi lao động nặng. Hiện tượng này được giải thích bởi đặc điểm sinh lý nào?",
        options: [
            "Tuyến sinh dục ngừng hoạt động tạm thời gây ra sự rối loạn chức năng điều khiển của tiểu não.",
            "Quá trình ức chế trên vỏ não diễn ra quá mạnh làm kìm hãm sự phối hợp vận động của các chi.",
            "Sự cốt hóa hoàn toàn của hệ xương khiến cơ thể mất đi tính linh hoạt trong các thao tác vận động.",
            "Hệ xương phát triển nhanh nhưng không cân đối với hệ cơ và hệ tim mạch phát triển chậm hơn."
        ],
        answer: 3,
        explanation: "Ở đầu tuổi thiếu niên (lớp 7), xương dài ra nhanh làm thay đổi tỉ lệ cơ thể trong khi hệ cơ và hệ tim mạch phát triển chậm hơn, gây vụng về vận động và mau mệt."
    },
    {
        id: 50,
        source: "Bộ 2",
        question: "Cấu trúc tâm lí của tính cách bao gồm hệ thống nào dưới đây?",
        options: [
            "Hệ thống cường độ, nhịp độ của các hoạt động tâm lý và sắc thái hành vi bẩm sinh của cá nhân.",
            "Hệ thống thái độ đối với hiện thực và hệ thống hành vi, cử chỉ, cách nói năng tương ứng.",
            "Hệ thống các phản xạ không điều kiện và có điều kiện bẩm sinh.",
            "Hệ thống tốc độ thần kinh hưng phấn và ức chế ở hệ thần kinh trung ương."
        ],
        answer: 1,
        explanation: "Tính cách là sự thống nhất giữa hệ thống thái độ đối với hiện thực và hệ thống hành vi, cử chỉ, cách nói năng tương ứng."
    },
    {
        id: 51,
        source: "Bộ 2",
        question: "Luận điểm nào sau đây phản ánh đúng quan điểm của Thuyết hội tụ hai yếu tố về sự phát triển tâm lý trẻ em?",
        options: [
            "Giáo dục giữ vai trò chủ đạo, định hướng và dẫn dắt sự phát triển của cả di truyền lẫn môi trường.",
            "Hoạt động tích cực của cá nhân là yếu tố quyết định trực tiếp sự hình thành các thuộc tính tâm lý.",
            "Di truyền giữ vai trò chủ yếu, còn môi trường là điều kiện biến yếu tố có sẵn thành hiện thực.",
            "Môi trường quyết định trực tiếp nhân cách, còn di truyền chỉ đóng vai trò là chất xúc tác phụ trợ."
        ],
        answer: 2,
        explanation: "Thuyết hội tụ hai yếu tố (W. Stern) xem di truyền giữ vai trò quyết định chủ yếu, còn môi trường chỉ là điều kiện hiện thực hóa các yếu tố có sẵn."
    }

    {
        id: 52,
        source: "Bộ 2",
        question: "Căn cứ vào thời gian tồn tại và vị trí tương đối trong nhân cách, hiện tượng tâm lí được chia thành những loại nào?",
        options: [
            "Cảm giác, tri giác và tư duy.",
            "Nhận thức cảm tính, nhận thức lí tính và ý chí.",
            "Ý thức, vô thức và tự ý thức.",
            "Quá trình tâm lí, trạng thái tâm lí và thuộc tính tâm lí."
        ],
        answer: 3,
        explanation: "Dựa trên thời gian tồn tại và vị trí tương đối trong nhân cách, hiện tượng tâm lí chia thành 3 nhóm theo độ bền vững tăng dần: Quá trình tâm lí, Trạng thái tâm lí và Thuộc tính tâm lí."
    },
    {
        id: 53,
        source: "Bộ 2",
        question: "Để giúp học sinh hình thành khái niệm khoa học chuẩn xác, giáo viên cần tổ chức cho các em thực hiện tốt các thao tác tư duy nào?",
        options: [
            "Tăng cường các hình thức tưởng tượng tích cực, mơ mộng và liên tưởng ngẫu nhiên.",
            "Phân tích, tổng hợp, trừu tượng hóa và khái quát hóa những thuộc tính bản chất của đối tượng.",
            "Ghi nhớ máy móc các định nghĩa trong sách giáo khoa và thuộc lòng các bài giải mẫu.",
            "Quan sát các biểu tượng bên ngoài của sự vật hiện tượng mà không cần so sánh hay tổng hợp thông tin."
        ],
        answer: 1,
        explanation: "Hình thành khái niệm khoa học đòi hỏi phải gạt bỏ dấu hiệu bề ngoài, giữ lại dấu hiệu bản chất thông qua phân tích, tổng hợp, trừu tượng hóa và khái quát hóa."
    },
    {
        id: 54,
        source: "Bộ 2",
        question: "Xuất phát từ đặc điểm tính chủ thể của tâm lí người, nhà giáo dục cần tuân thủ yêu cầu nào trong quá trình giảng dạy?",
        options: [
            "Các đặc điểm tâm sinh lí cá biệt của cá nhân là không quan trọng.",
            "Đánh giá học sinh qua điểm số học thuộc lòng.",
            "Áp dụng nguyên tắc sát đối tượng, tôn trọng học sinh.",
            "Áp dụng một phương pháp chung cho mọi học sinh."
        ],
        answer: 2,
        explanation: "Tâm lí người mang tính chủ thể nên cùng một tác động giáo dục nhưng mỗi học sinh có phản ứng khác nhau; nhà giáo dục cần hiểu rõ từng cá nhân và tôn trọng sự khác biệt."
    },
    {
        id: 55,
        source: "Bộ 2",
        question: "Một học sinh lớp 7 có chiều cao tăng vọt nhưng thường xuyên lóng ngóng, hay làm rơi vỡ đồ dùng học tập và dễ mệt mỏi khi lao động nặng. Hiện tượng này được giải thích bởi đặc điểm sinh lý nào?",
        options: [
            "Tuyến sinh dục ngừng hoạt động tạm thời gây ra sự rối loạn chức năng điều khiển của tiểu não.",
            "Quá trình ức chế trên vỏ não diễn ra quá mạnh làm kìm hãm sự phối hợp vận động của các chi.",
            "Sự cốt hóa hoàn toàn của hệ xương khiến cơ thể mất đi tính linh hoạt trong các thao tác vận động.",
            "Hệ xương phát triển nhanh nhưng không cân đối với hệ cơ và hệ tim mạch phát triển chậm hơn."
        ],
        answer: 3,
        explanation: "Ở đầu tuổi thiếu niên (lớp 7), xương dài ra nhanh làm thay đổi tỉ lệ cơ thể trong khi hệ cơ và hệ tim mạch phát triển chậm hơn, gây vụng về vận động và mau mệt."
    },
    {
        id: 56,
        source: "Bộ 2",
        question: "Cấu trúc tâm lí của tính cách bao gồm hệ thống nào dưới đây?",
        options: [
            "Hệ thống cường độ, nhịp độ của các hoạt động tâm lý và sắc thái hành vi bẩm sinh của cá nhân.",
            "Hệ thống thái độ đối với hiện thực và hệ thống hành vi, cử chỉ, cách nói năng tương ứng.",
            "Hệ thống các phản xạ không điều kiện và có điều kiện bẩm sinh.",
            "Hệ thống tốc độ thần kinh hưng phấn và ức chế ở hệ thần kinh trung ương."
        ],
        answer: 1,
        explanation: "Tính cách là sự thống nhất giữa hệ thống thái độ đối với hiện thực và hệ thống hành vi, cử chỉ, cách nói năng tương ứng."
    },
    {
        id: 57,
        source: "Bộ 2",
        question: "Luận điểm nào sau đây phản ánh đúng quan điểm của Thuyết hội tụ hai yếu tố về sự phát triển tâm lý trẻ em?",
        options: [
            "Giáo dục giữ vai trò chủ đạo, định hướng và dẫn dắt sự phát triển của cả di truyền lẫn môi trường.",
            "Hoạt động tích cực của cá nhân là yếu tố quyết định trực tiếp sự hình thành các thuộc tính tâm lý.",
            "Di truyền giữ vai trò chủ yếu, còn môi trường là điều kiện biến yếu tố có sẵn thành hiện thực.",
            "Môi trường quyết định trực tiếp nhân cách, còn di truyền chỉ đóng vai trò là chất xúc tác phụ trợ."
        ],
        answer: 2,
        explanation: "Thuyết hội tụ hai yếu tố (W. Stern) xem di truyền giữ vai trò quyết định chủ yếu, còn môi trường chỉ là điều kiện hiện thực hóa các yếu tố có sẵn."
    },
    {
        id: 58,
        source: "Bộ 2",
        question: "Để xây dựng uy tín chân chính trước học sinh và phụ huynh, người giáo viên trẻ cần tập trung rèn luyện nhóm yếu tố nào sau đây?",
        options: [
            "Chỉ tập trung nâng cao trình độ chuyên môn sâu mà không cần quan tâm đến đời sống tình cảm của học sinh.",
            "Sử dụng biện pháp trấn áp nghiêm khắc để học sinh luôn nể sợ và tuyệt đối phục tùng mọi mệnh lệnh.",
            "Tận tụy với nghề, đối xử công bằng, không ngừng trau dồi chuyên môn và giữ tác phong mô phạm.",
            "Tạo mối quan hệ thân mật, xuề xòa như bạn bè cùng trang lứa để xóa nhòa khoảng cách thầy trò."
        ],
        answer: 2,
        explanation: "Uy tín chân chính của giáo viên hình thành từ sự thống nhất giữa năng lực chuyên môn vững vàng và phẩm chất nhân cách mẫu mực."
    },
    {
        id: 59,
        source: "Bộ 2",
        question: "Để rèn luyện và phát triển tư duy khoa học cho học sinh THCS trong quá trình dạy học, giáo viên cần ưu tiên thực hiện biện pháp sư phạm nào?",
        options: [
            "Giảm bớt các bài tập đòi hỏi phân tích phức tạp để tránh gây căng thẳng cho hệ thần kinh của các em.",
            "Khuyến khích học sinh lập luận, tự chứng minh vấn đề và vận dụng tri thức giải quyết tình huống mới.",
            "Yêu cầu học sinh học thuộc lòng nguyên văn các định nghĩa trong sách giáo khoa để đảm bảo tính chính xác.",
            "Chỉ sử dụng các phương tiện trực quan sinh động vì tư duy của thiếu niên chưa có khả năng khái quát hóa."
        ],
        answer: 1,
        explanation: "Học sinh THCS có tư duy trừu tượng – logic phát triển mạnh, thích lập luận độc lập nên cần được rèn luyện qua phân tích, chứng minh và giải quyết vấn đề."
    },
    {
        id: 60,
        source: "Bộ 2",
        question: "Hiện tượng tâm lý dưới ngưỡng ý thức phản ánh trạng thái nội tại luôn ở tư thế sẵn sàng đón nhận, tiếp nhận một tác động nhất định, qua đó định hướng và ảnh hưởng trực tiếp đến tính linh hoạt cũng như tính ổn định của hoạt động gọi là gì?",
        options: [
            "Bản năng.",
            "Tâm thế.",
            "Kỹ xảo.",
            "Thói quen."
        ],
        answer: 1,
        explanation: "Tâm thế (D.N. Uznadze) là trạng thái tâm lý tiềm ẩn dưới ngưỡng ý thức, biểu hiện sự sẵn sàng của chủ thể hướng tới một đối tượng hoặc phương thức hành động."
    },
    {
        id: 61,
        source: "Bộ 2",
        question: "Các nhà kỹ thuật thiết kế máy bay dựa trên mô phỏng hình dáng và cơ chế bay của các loài chim. Đây là ứng dụng cách sáng tạo nào trong tưởng tượng?",
        options: [
            "Chắp ghép.",
            "Nhấn mạnh.",
            "Thay đổi kích thước.",
            "Loại suy."
        ],
        answer: 3,
        explanation: "Loại suy (tương tự hóa) là cách tạo ra hình ảnh mới dựa trên sự mô phỏng, bắt chước cấu tạo hoặc nguyên lý hoạt động có thật trong tự nhiên."
    },
    {
        id: 62,
        source: "Bộ 2",
        question: "Một học sinh rất chăm chỉ học tập nhưng luôn rơi vào trạng thái lo âu, căng thẳng tột độ trước mỗi kỳ thi vì sợ không đạt được danh hiệu học sinh giỏi để làm hài lòng cha mẹ. Hiện tượng này phản ánh điều gì?",
        options: [
            "Học sinh bị chi phối bởi động cơ quan hệ xã hội nên chứa đựng xung đột nội tâm và căng thẳng tâm lý.",
            "Hoạt động học tập của học sinh đang diễn ra theo phương thức học ngẫu nhiên trong đời sống.",
            "Học sinh đang được thúc đẩy bởi động cơ hoàn thiện tri thức nên có tinh thần trách nhiệm rất cao.",
            "Học sinh thiếu năng lực tư duy logic nên không thể tự tin vào kết quả học tập của bản thân mình."
        ],
        answer: 0,
        explanation: "Học vì danh hiệu, điểm số để làm hài lòng cha mẹ thuộc động cơ quan hệ xã hội (bên ngoài), dễ tạo áp lực, xung đột nội tâm và lo âu."
    },
    {
        id: 63,
        source: "Bộ 2",
        question: "Một học sinh lớp 11 thường xuyên có thái độ tự cao, coi thường bạn bè xung quanh, nhưng đôi khi lại rơi vào trạng thái tự ti, phê phán gay gắt những khuyết điểm nhỏ của bản thân. Đặc điểm tự ý thức nào của học sinh THPT giải thích hiện tượng này?",
        options: [
            "Học sinh THPT hoàn toàn phụ thuộc vào nhận xét của người khác nên không có tiêu chuẩn tự đánh giá.",
            "Sự phát triển tự ý thức ở lứa tuổi này diễn ra thụ động, thiếu tính độc lập trong phân tích bản thân.",
            "Học sinh THPT thường có xu hướng cường điệu hóa khi tự đánh giá ưu điểm hoặc nhược điểm của mình.",
            "Khả năng tự ý thức của học sinh THPT mới chỉ dừng lại ở việc nhận thức hình ảnh thể chất bên ngoài."
        ],
        answer: 2,
        explanation: "Tự ý thức của học sinh THPT phát triển mạnh nhưng dễ mang tính cực đoan, thổi phồng ưu điểm (tự cao) hoặc phóng đại khuyết điểm (tự ti)."
    },
    {
        id: 64,
        source: "Bộ 2",
        question: "Nhà sư phạm Đức Đictécvec từng nhận xét: \"Người thầy giáo tồi là người thầy giáo mang chân lý đến sẵn; còn người thầy giáo giỏi là người biết dạy học sinh đi tìm chân lý\". Nhận xét này nhấn mạnh đặc điểm nào của lao động sư phạm?",
        options: [
            "Tính nghiêm túc không cho phép tạo ra thứ phẩm trong giáo dục.",
            "Tính khoa học và chính xác tuyệt đối của tri thức truyền đạt.",
            "Tính sáng tạo cao trong việc tổ chức hoạt động nhận thức cho học sinh.",
            "Tính kế tục và luận chứng chặt chẽ trong ngôn ngữ giảng dạy."
        ],
        answer: 2,
        explanation: "Lao động sư phạm đòi hỏi tính sáng tạo cao trong việc thiết kế tình huống, tổ chức và dẫn dắt học sinh tự lực chiếm lĩnh tri thức."
    },
    {
        id: 65,
        source: "Bộ 2",
        question: "Sự quên diễn ra theo quy luật nào?",
        options: [
            "Tốc độ quên không đều, chỉ quên vào thời điểm đêm tối khi ngủ.",
            "Tốc độ quên không đều: ban đầu không quên, sau một thời gian dài mới bắt đầu quên nhanh.",
            "Tốc độ quên không đều: lúc đầu quên rất nhanh và nhiều, sau đó tốc độ quên giảm dần.",
            "Tốc độ quên diễn ra đều đặn theo từng giờ, tốc độ quên ở những người khác nhau là giống nhau."
        ],
        answer: 2,
        explanation: "Theo đường cong quên của Ebbinghaus, tốc độ quên không đều: ngay sau khi ghi nhớ quên rất nhanh và nhiều, về sau tốc độ quên giảm dần."
    },
    {
        id: 66,
        source: "Bộ 2",
        question: "Nét chủ yếu và mang tính quyết định nhất trong sự phát triển nhân cách của lứa tuổi học sinh THPT (đầu tuổi thanh niên) là gì?",
        options: [
            "Sự nảy sinh cảm giác mình đã là người lớn và xu hướng chống đối người lớn.",
            "Sự hình thành thế giới quan hoàn chỉnh với tư cách một hệ thống quan điểm riêng.",
            "Sự chuyển biến hoạt động nhận thức từ tính không chủ định sang tính có chủ định.",
            "Sự phát triển mạnh mẽ nhưng mất cân đối giữa hệ xương và hệ cơ bắp trong cơ thể."
        ],
        answer: 1,
        explanation: "Sự hình thành thế giới quan khoa học hoàn chỉnh là nét cấu tạo tâm lý mới trung tâm và quyết định nhất trong nhân cách học sinh THPT."
    },
    {
        id: 67,
        source: "Bộ 2",
        question: "Để khơi dậy động cơ hoàn thiện tri thức cho học sinh trong dạy học, giáo viên nên áp dụng biện pháp sư phạm nào sau đây?",
        options: [
            "Nhấn mạnh trách nhiệm phải đạt điểm cao để làm đẹp lòng cha mẹ và giữ vững danh dự của gia đình.",
            "Áp dụng chế độ thưởng vật chất và trừ điểm thi đua nghiêm ngặt đối với mọi bài kiểm tra trên lớp.",
            "Tổ chức các nhiệm vụ học tập mang tính khám phá, gắn với thực tiễn để kích thích hứng thú nhận thức.",
            "Công khai bảng xếp hạng điểm số hàng tuần để tạo áp lực cạnh tranh giữa các thành viên trong lớp."
        ],
        answer: 2,
        explanation: "Động cơ hoàn thiện tri thức bắt nguồn từ nhu cầu hiểu biết và hứng thú nội tại đối với nội dung tri thức và hoạt động khám phá."
    },
    {
        id: 68,
        source: "Bộ 2",
        question: "Tổ hợp những thuộc tính tâm lý độc đáo của cá nhân phù hợp với yêu cầu của một hoạt động nhất định và đảm bảo cho hoạt động đó đạt kết quả được gọi là gì?",
        options: [
            "Năng khiếu.",
            "Thiên tài.",
            "Tài năng.",
            "Năng lực."
        ],
        answer: 3,
        explanation: "Đây là định nghĩa chuẩn của Năng lực trong tâm lý học đại cương."
    },
    {
        id: 69,
        source: "Bộ 2",
        question: "Hiện tượng người mẹ vừa giận vừa thương khi con mắc lỗi thể hiện quy luật nào của tình cảm?",
        options: [
            "Quy luật pha trộn.",
            "Quy luật di chuyển.",
            "Quy luật thích ứng.",
            "Quy luật lây lan."
        ],
        answer: 0,
        explanation: "Quy luật pha trộn cho phép hai tình cảm đối cực nhau (giận và thương) cùng tồn tại đồng thời ở một chủ thể đối với cùng một đối tượng."
    },
    {
        id: 70,
        source: "Bộ 2",
        question: "Trạng thái cảm xúc có cường độ rất mạnh, xảy ra trong thời gian ngắn và làm con người không làm chủ được bản thân gọi là gì?",
        options: [
            "Xúc động.",
            "Tình cảm.",
            "Stress.",
            "Tâm trạng."
        ],
        answer: 0,
        explanation: "Xúc động là dạng xúc cảm có cường độ rất mạnh, diễn ra trong thời gian ngắn, khiến con người mất khả năng tự chủ tạm thời."
    },
    {
        id: 71,
        source: "Bộ 2",
        question: "Thao tác tư duy nào dùng trí óc để gạt bỏ những mặt, thuộc tính thứ yếu và chỉ giữ lại thuộc tính bản chất?",
        options: [
            "Phân tích.",
            "So sánh.",
            "Khái quát hóa.",
            "Trừu tượng hóa."
        ],
        answer: 3,
        explanation: "Trừu tượng hóa là thao tác tách bỏ các thuộc tính thứ yếu, không cần thiết để chỉ giữ lại thuộc tính bản chất phục vụ cho tư duy."
    },
    {
        id: 72,
        source: "Bộ 2",
        question: "Theo quan điểm sư phạm, loại động cơ học tập nào được đánh giá là tối ưu và không chứa đựng xung đột nội tâm?",
        options: [
            "Động cơ hoàn thiện tri thức xuất phát từ lòng khao khát mở rộng hiểu biết và say mê nhiệm vụ học tập.",
            "Động cơ hiếu danh nhằm khẳng định vị thế vượt trội và sự khâm phục của bạn bè cùng trang lứa.",
            "Động cơ quan hệ xã hội xuất phát từ mong muốn nhận được phần thưởng hoặc lời khen từ cha mẹ.",
            "Động cơ tránh né hình phạt và áp lực thi đua từ quy định kỷ luật của nhà trường và tập thể lớp."
        ],
        answer: 0,
        explanation: "Động cơ hoàn thiện tri thức gắn trực tiếp với mục đích chiếm lĩnh tri thức nên mang tính tự giác cao và không gây xung đột nội tâm."
    },
    {
        id: 73,
        source: "Bộ 2",
        question: "Thái độ đặc biệt của cá nhân đối với đối tượng vừa có ý nghĩa đối với cuộc sống vừa có khả năng mang lại khoái cảm gọi là gì?",
        options: [
            "Thế giới quan.",
            "Nhu cầu.",
            "Lí tưởng.",
            "Hứng thú."
        ],
        answer: 3,
        explanation: "Định nghĩa chuẩn của Hứng thú trong cấu trúc xu hướng nhân cách."
    },
    {
        id: 74,
        source: "Bộ 2",
        question: "Một học sinh rất thích học môn Toán, thường xuyên chủ động tìm kiếm các bài toán khó để giải và luôn cảm thấy sung sướng, hào hứng mỗi khi tìm ra đáp án. Yếu tố thuộc xu hướng nhân cách nào đóng vai trò chính trong hành vi của học sinh này?",
        options: [
            "Lý tưởng sống.",
            "Thế giới quan.",
            "Hứng thú.",
            "Nhu cầu vật chất."
        ],
        answer: 2,
        explanation: "Sự yêu thích, chủ động tìm tòi và cảm giác hào hứng, sung sướng khi giải toán thể hiện rõ nét hứng thú nhận thức."
    },
    {
        id: 75,
        source: "Bộ 2",
        question: "Tư duy chỉ nảy sinh khi con người gặp phải hoàn cảnh nào?",
        options: [
            "Tình huống (hoàn cảnh) có vấn đề.",
            "Khi con người thực hiện các hoạt động quen thuộc, lặp đi lặp lại theo thói quen hằng ngày.",
            "Khi xuất hiện các kích thích mới lạ tác động trực tiếp vượt qua ngưỡng cảm giác.",
            "Hoàn cảnh đòi hỏi phải tái hiện lại các kinh nghiệm, biểu tượng cũ đã được lưu giữ trong trí nhớ."
        ],
        answer: 0,
        explanation: "Tư duy chỉ nảy sinh khi xuất hiện tình huống có vấn đề — hoàn cảnh chứa mâu thuẫn mà vốn kinh nghiệm cũ không giải quyết ngay được."
    },
    {
        id: 76,
        source: "Bộ 2",
        question: "Quá trình tác động qua lại giữa các hệ thống làm để lại dấu vết ở cả hệ thống tác động và hệ thống chịu tác động được gọi là gì?",
        options: [
            "Phản ánh.",
            "Tư duy.",
            "Cảm giác.",
            "Tri giác."
        ],
        answer: 0,
        explanation: "Phản ánh là thuộc tính chung của vật chất, biểu hiện ở sự tác động qua lại giữa các hệ thống và để lại dấu vết ở cả hai phía."
    },
    {
        id: 77,
        source: "Bộ 2",
        question: "Kiểu khí chất nào có đặc điểm trầm tĩnh, nhẫn nại, làm việc chắc chắn, khó thích nghi ngay với môi trường mới?",
        options: [
            "Bình thản.",
            "Nóng nảy.",
            "Ưu tư.",
            "Hăng hái."
        ],
        answer: 0,
        explanation: "Người khí chất bình thản (kiểu thần kinh mạnh, cân bằng, không linh hoạt) thường trầm tĩnh, kiên trì, chắc chắn nhưng thích nghi chậm."
    },
    {
        id: 78,
        source: "Bộ 2",
        question: "Một giáo viên có kiến thức chuyên môn rất uyên thâm nhưng bài giảng thường khô khan, khó hiểu vì thầy chỉ đọc lại nguyên văn tài liệu chuyên ngành mà không biết điều chỉnh cho phù hợp với trình độ học sinh. Giáo viên này đang hạn chế ở năng lực nào?",
        options: [
            "Năng lực vạch dự án phát triển nhân cách.",
            "Năng lực chế biến tài liệu học tập.",
            "Năng lực tổ chức các hoạt động xã hội.",
            "Năng lực hiểu biết tri thức chuyên môn."
        ],
        answer: 1,
        explanation: "Năng lực chế biến tài liệu học tập là khả năng gia công kiến thức khoa học thành bài giảng vừa sức, sinh động và dễ hiểu với học sinh."
    },
    {
        id: 79,
        source: "Bộ 2",
        question: "Quy luật tình cảm nào thể hiện qua câu tục ngữ \"Gần thường xa thương\"?",
        options: [
            "Quy luật tương phản.",
            "Quy luật pha trộn.",
            "Quy luật thích ứng.",
            "Quy luật lây lan."
        ],
        answer: 2,
        explanation: "Quy luật thích ứng: tình cảm lặp lại đơn điệu dễ bị lắng xuống (gần thường), còn khi xa cách cảm xúc lại trỗi dậy mạnh hơn (xa thương)."
    },
    {
        id: 80,
        source: "Bộ 2",
        question: "Một học sinh lớp 8 hiểu rõ định nghĩa khoa học về lớp thú, nhưng trong bài kiểm tra vẫn xếp cá voi vào nhóm loài cá. Hiện tượng này phản ánh đặc điểm nào của tư duy lứa tuổi thiếu niên?",
        options: [
            "Tính phê phán của tư duy phát triển quá mức khiến học sinh phủ nhận các quy luật phân loại khoa học.",
            "Các em nắm được dấu hiệu bản chất của khái niệm nhưng chưa biết phân biệt trong mọi trường hợp cụ thể.",
            "Tư duy hình tượng cụ thể đã biến mất hoàn toàn, nhường chỗ cho tư duy trừu tượng thuần túy.",
            "Trí nhớ máy móc chiếm ưu thế tuyệt đối nên học sinh chỉ ghi nhớ tên gọi bề ngoài của sự vật."
        ],
        answer: 1,
        explanation: "Tư duy trừu tượng của thiếu niên đang hình thành nên đôi khi vẫn bị chi phối bởi dấu hiệu trực quan bề ngoài (cá voi sống dưới nước, giống cá)."
    },
    {
        id: 81,
        source: "Bộ 2",
        question: "Nguồn gốc của hiện tượng tâm lí người là:",
        options: [
            "điều kiện địa lí tự nhiên, trong đó các mối quan hệ tự nhiên là cái quyết định.",
            "thế giới khách quan, trong đó các mối quan hệ xã hội là cái quyết định.",
            "sản phẩm tinh thần thuần túy do bộ não tự tiết ra, trong đó bộ não là cái quyết định.",
            "trạng thái sinh lí di truyền của hệ thần kinh, trong đó các mối quan hệ di truyền là cái quyết định."
        ],
        answer: 1,
        explanation: "Tâm lí người có nguồn gốc từ thế giới khách quan, trong đó các mối quan hệ xã hội – lịch sử giữ vai trò quyết định bản chất."
    },
    {
        id: 82,
        source: "Bộ 2",
        question: "Những thái độ cảm xúc ổn định của con người đối với hiện thực, phản ánh ý nghĩa của chúng trong mối liên hệ với nhu cầu và động cơ của họ, là định nghĩa của:",
        options: [
            "Xúc động.",
            "Tâm trạng.",
            "Xúc cảm.",
            "Tình cảm."
        ],
        answer: 3,
        explanation: "Tình cảm là những thái độ cảm xúc mang tính ổn định, khái quát và bền vững của con người đối với hiện thực."
    },
    {
        id: 83,
        source: "Bộ 2",
        question: "Nhằm hạn chế tác động tiêu cực từ các nhóm, hội tự phát ngoài nhà trường đối với học sinh THPT, nhà trường và giáo viên cần thực hiện giải pháp nào sau đây?",
        options: [
            "Tổ chức các hoạt động tập thể trong nhà trường phong phú, sinh động để thu hút tính tích cực của các em.",
            "Yêu cầu phụ huynh giám sát toàn bộ thời gian rảnh rỗi của học sinh tại nhà sau giờ học chính khóa.",
            "Chia tách các nhóm bạn thân trong lớp thành nhiều tổ khác nhau để phá vỡ sự liên kết giữa các em.",
            "Ban hành nội quy cấm học sinh tham gia bất kỳ hoạt động giao lưu nào ngoài phạm vi lớp học."
        ],
        answer: 0,
        explanation: "Tạo sân chơi và hoạt động tập thể lành mạnh đáp ứng nhu cầu giao lưu, khẳng định mình của học sinh THPT, hạn chế sức hút của nhóm tự phát."
    },
    {
        id: 84,
        source: "Bộ 2",
        question: "Để giúp người học nâng cao tinh thần tự giác và phát triển năng lực tự ý thức trong quá trình học tập, phương pháp nào sau đây là phù hợp nhất?",
        options: [
            "Yêu cầu người học ghi nhớ máy móc các đáp án mẫu mà không cần phân tích bản chất logic.",
            "Hạn chế việc cho người học tự phân tích những lỗi sai mà mình đã gặp phải trong quá trình làm bài.",
            "Duy trì thói quen học tập phụ thuộc hoàn toàn vào sự nhắc nhở, thúc ép từ người khác.",
            "Khuyến khích người học tự nhận thức, tự đánh giá và tự điều chỉnh hành vi, kết quả học tập của bản thân."
        ],
        answer: 3,
        explanation: "Tự ý thức và tính tự giác phát triển thông qua việc người học tự soi chiếu, tự đánh giá và tự điều chỉnh quá trình học tập của mình."
    },
    {
        id: 85,
        source: "Bộ 2",
        question: "Đặc điểm lao động nào phân biệt rõ nhất nghề thầy giáo với các nghề khác cũng có đối tượng quan hệ trực tiếp là con người (như bác sĩ, hướng dẫn viên du lịch)?",
        options: [
            "Công cụ lao động chủ yếu của người thầy giáo chính là nhân cách hoàn thiện của bản thân họ.",
            "Sản phẩm lao động của người thầy giáo có thể nhìn thấy và đánh giá kết quả ngay lập tức.",
            "Công cụ lao động chủ yếu của người thầy giáo là hệ thống phương tiện kỹ thuật hiện đại.",
            "Lao động của người thầy giáo chỉ giới hạn nghiêm ngặt trong không gian lớp học và giờ hành chính."
        ],
        answer: 0,
        explanation: "Người giáo viên dùng chính nhân cách, phẩm chất và lối sống mẫu mực của bản thân làm công cụ chủ yếu để giáo dục nhân cách học sinh."
    },
    {
        id: 86,
        source: "Bộ 2",
        question: "Theo C. Mác, điểm khác nhau cơ bản nhất giữa con người và con vật là gì?",
        options: [
            "Con người có hệ thần kinh tiến hóa hơn.",
            "Con người có xúc cảm, tình cảm.",
            "Con người có cơ quan thị giác tinh vi hơn.",
            "Con người là một chủ thể có ý thức."
        ],
        answer: 3,
        explanation: "Ý thức (gắn với lao động xã hội và ngôn ngữ) là đặc trưng bản chất phân biệt con người với thế giới động vật."
    },
    {
        id: 87,
        source: "Bộ 2",
        question: "Khả năng nhận thức cao nhất chỉ có ở con người, giúp con người hiểu được các tri thức đã tiếp thu và được phản ánh thông qua ngôn ngữ là gì?",
        options: [
            "Bản năng.",
            "Vô thức.",
            "Ý thức.",
            "Tiềm thức."
        ],
        answer: 2,
        explanation: "Ý thức là hình thức phản ánh tâm lý cao nhất chỉ có ở con người, gắn liền với ngôn ngữ."
    },
    {
        id: 88,
        source: "Bộ 2",
        question: "Nhiều học sinh lớp 12 chỉ tập trung học thật giỏi các môn thuộc tổ hợp xét tuyển đại học và tỏ ra thờ ơ, bỏ bê các môn học còn lại. Nguyên nhân tâm lý trực tiếp dẫn đến hiện tượng \"học lệch\" này là gì?",
        options: [
            "Hứng thú học tập của học sinh THPT mang tính lựa chọn cao và gắn liền với khuynh hướng nghề nghiệp.",
            "Năng lực chú ý có chủ định và khả năng phân phối chú ý của học sinh THPT bị suy giảm đáng kể.",
            "Nội dung chương trình các môn học ngoài tổ hợp xét tuyển không có tính khoa học và thực tiễn.",
            "Sự phát triển trí tuệ của học sinh THPT không cho phép các em tiếp thu nhiều lĩnh vực tri thức cùng lúc."
        ],
        answer: 0,
        explanation: "Học sinh cuối cấp THPT có hứng thú nhận thức phân hóa rõ rệt theo định hướng chọn ngành, chọn nghề đại học."
    },
    {
        id: 89,
        source: "Bộ 2",
        question: "Trong công tác giáo dục đạo đức cho học sinh phổ thông, để chuyển hóa \"tri thức đạo đức\" thành \"niềm tin đạo đức\" vững chắc, biện pháp cốt lõi nhất mà giáo viên cần tổ chức là gì?",
        options: [
            "Đưa ra các hình thức kỷ luật nghiêm khắc đối với những học sinh chưa nắm vững lý thuyết về chuẩn mực đạo đức.",
            "Tổ chức cho học sinh trực tiếp trải nghiệm và thực hành các chuẩn mực đạo đức trong hoạt động thực tiễn.",
            "Tăng cường các bài giảng lý thuyết đạo đức kết hợp với việc kiểm tra, đánh giá bằng hình thức trắc nghiệm.",
            "Tổ chức cho học sinh chép lại và học thuộc lòng các quy tắc ứng xử văn minh trong nhà trường."
        ],
        answer: 1,
        explanation: "Chỉ thông qua trải nghiệm và thực hành trong hoạt động thực tiễn, tri thức đạo đức mới chuyển hóa thành niềm tin đạo đức bền vững."
    },
    {
        id: 90,
        source: "Bộ 2",
        question: "Ngưỡng cảm giác là gì?",
        options: [
            "Khả năng phản ánh trọn vẹn các thuộc tính bề ngoài của sự vật, hiện tượng khi chúng tác động trực tiếp vào giác quan.",
            "Mức độ biến đổi của quá trình nhận thức khi xuất hiện các kích thích mới lạ từ môi trường xung quanh.",
            "Giới hạn của cường độ mà ở đó kích thích gây ra được cảm giác.",
            "Khả năng duy trì sự tập trung chú ý lâu dài vào một hay một số đối tượng của hoạt động."
        ],
        answer: 2,
        explanation: "Ngưỡng cảm giác là giới hạn cường độ kích thích mà ở đó kích thích gây ra được cảm giác (ngưỡng dưới và ngưỡng trên)."
    },
    {
        id: 91,
        source: "Bộ 2",
        question: "Loại trí nhớ phản ánh các ý nghĩ, tư tưởng của con người và gắn liền với hệ thống tín hiệu thứ hai là gì?",
        options: [
            "Trí nhớ hình ảnh.",
            "Trí nhớ cảm xúc.",
            "Trí nhớ từ ngữ - logic.",
            "Trí nhớ vận động."
        ],
        answer: 2,
        explanation: "Trí nhớ từ ngữ - logic ghi giữ và tái hiện các ý nghĩ, khái niệm, tư tưởng gắn liền với ngôn ngữ (hệ thống tín hiệu thứ hai)."
    },
    {
        id: 92,
        source: "Bộ 2",
        question: "Khi viết bảng việc giáo viên sử dụng màu sắc khác biệt để gạch chân các từ khóa là ứng dụng quy luật tri giác nào?",
        options: [
            "Quy luật tính lựa chọn của tri giác.",
            "Quy luật tổng giác.",
            "Quy luật ảo ảnh.",
            "Quy luật tính ổn định của tri giác."
        ],
        answer: 0,
        explanation: "Dùng màu sắc và gạch chân giúp tách từ khóa (đối tượng tri giác) nổi bật lên khỏi nền bảng (bối cảnh)."
    },
    {
        id: 93,
        source: "Bộ 2",
        question: "Khả năng cùng một lúc chú ý đầy đủ đến nhiều đối tượng hay nhiều hoạt động khác nhau một cách có chủ định là thuộc tính nào?",
        options: [
            "Sự di chuyển chú ý.",
            "Sự bền vững chú ý.",
            "Sức tập trung chú ý.",
            "Sự phân phối chú ý."
        ],
        answer: 3,
        explanation: "Sự phân phối chú ý là khả năng hướng ý thức đồng thời vào nhiều đối tượng hoặc nhiều hoạt động khác nhau một cách có chủ định."
    },
    {
        id: 94,
        source: "Bộ 2",
        question: "Sự tri giác sai lệch về sự vật hiện tượng một cách khách quan trong những điều kiện nhất định gọi là hiện tượng gì?",
        options: [
            "Ảo ảnh tri giác.",
            "Tính lựa chọn của tri giác.",
            "Tổng giác.",
            "Tính có ý nghĩa của tri giác."
        ],
        answer: 0,
        explanation: "Ảo ảnh tri giác là sự phản ánh sai lệch một cách khách quan về đối tượng do các điều kiện tác động nhất định."
    },
    {
        id: 95,
        source: "Bộ 2",
        question: "Trong tiết sinh hoạt lớp ở bậc THCS, khi một học sinh vi phạm nội quy, giáo viên cần đặc biệt lưu ý điều gì về tâm lý lứa tuổi của các em?",
        options: [
            "Giao toàn bộ quyền quyết định hình thức kỷ luật cho ban cán sự lớp để đề cao tính tự quản của thiếu niên.",
            "Tránh dùng những lời lẽ xúc phạm danh dự trước tập thể hoặc để tập thể tẩy chay, cô lập cá nhân em đó.",
            "Yêu cầu cả lớp lên án gay gắt hành vi của bạn để tạo áp lực tâm lý giúp em đó nhanh chóng sửa chữa.",
            "Chuyển ngay học sinh vi phạm sang lớp khác để tránh làm ảnh hưởng xấu đến phong trào thi đua chung."
        ],
        answer: 1,
        explanation: "Thiếu niên có lòng tự trọng cao và rất nhạy cảm với sự đánh giá của bạn bè; phê bình xúc phạm trước lớp dễ gây tổn thương tâm lý nặng nề."
    },
    {
        id: 96,
        source: "Bộ 2",
        question: "Cách sáng tạo hình ảnh mới trong tưởng tượng bằng cách kết hợp các bộ phận của nhiều sự vật lại mà các bộ phận vẫn giữ nguyên gọi là gì?",
        options: [
            "Điển hình hóa.",
            "Chắp ghép.",
            "Liên hợp.",
            "Loại suy."
        ],
        answer: 1,
        explanation: "Chắp ghép là cách ghép các bộ phận của nhiều sự vật khác nhau thành hình ảnh mới mà các bộ phận đó vẫn giữ nguyên đặc điểm ban đầu."
    }
];
