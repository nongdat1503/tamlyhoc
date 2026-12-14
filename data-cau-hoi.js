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
