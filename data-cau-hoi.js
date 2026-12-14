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
    },
    {
        id: 52,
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
        id: 53,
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
        id: 54,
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
        id: 55,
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
        id: 56,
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
        id: 57,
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
        id: 58,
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
        id: 59,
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
        id: 60,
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
        id: 61,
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
        id: 62,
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
        id: 63,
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
        id: 64,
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
        id: 65,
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
        id: 66,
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
        id: 67,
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
        id: 68,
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
        id: 69,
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
        id: 70,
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
        id: 71,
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
        id: 72,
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
        id: 73,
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
        id: 74,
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
        id: 75,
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
        id: 76,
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
        id: 77,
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
        id: 78,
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
        id: 79,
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
        id: 80,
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
        id: 81,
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
        id: 82,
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
        id: 83,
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
        id: 84,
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
        id: 85,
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
        id: 86,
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
        id: 87,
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
        id: 88,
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
        id: 89,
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
        id: 90,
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
    {
        id: 91,
        source: "Bộ 3",
        question: "Khi giáo viên đang chấm một loạt bài rất kém, bất ngờ gặp một bài ở mức khá thì có xu hướng vui hơn và cho điểm cao hơn bình thường. Hiện tượng này do quy luật tình cảm nào chi phối?",
        options: [
            "Quy luật tương phản.",
            "Quy luật thích ứng.",
            "Quy luật di chuyển.",
            "Quy luật lây lan."
        ],
        answer: 0,
        explanation: "Quy luật tương phản trong đời sống tình cảm diễn ra khi hai tác động ngược chiều (hoặc trái ngược nhau về tính chất, mức độ) cùng tác động hoặc nối tiếp nhau làm tăng cường độ cảm xúc của nhau. Khi giáo viên đang chấm một loạt bài rất kém (tạo trạng thái hụt hẫng, chán nản) mà bất ngờ gặp một bài làm ở mức khá (tích cực hơn hẳn so với mặt bằng vừa chấm), sự đối lập này làm tăng mạnh cảm xúc hài lòng, khiến giáo viên đánh giá và cho điểm cao hơn mức bình thường."
    },
    {
        id: 92,
        source: "Bộ 3",
        question: "Đặc điểm nổi bật nhất trong hoạt động thần kinh cấp cao của học sinh THCS (lứa tuổi thiếu niên) là gì?",
        options: [
            "Hệ thống tín hiệu thứ hai phát triển hoàn thiện và lấn át hoàn toàn hệ thống tín hiệu thứ nhất.",
            "Quá trình hưng phấn chiếm ưu thế, mang tính lan tỏa và ức chế phân biệt bị suy giảm.",
            "Quá trình ức chế phân biệt chiếm ưu thế tuyệt đối so với quá trình hưng phấn trên vỏ não.",
            "Cấu trúc tế bào đại não và các dây thần kinh liên hợp đã phát triển hoàn chỉnh như người lớn."
        ],
        answer: 1,
        explanation: "Ở lứa tuổi thiếu niên (THCS), hoạt động thần kinh cấp cao đặc trưng bởi sự mất cân bằng tương đối giữa hai quá trình hưng phấn và ức chế: quá trình hưng phấn diễn ra mạnh mẽ và dễ lan tỏa trên vỏ não, trong khi quá trình ức chế (đặc biệt là ức chế phân biệt) còn yếu và bị suy giảm tạm thời. Điều này giải thích vì sao học sinh THCS thường dễ xúc động, bốc đồng, khó kiềm chế cảm xúc và dễ phản ứng thái quá trước các tác động từ bên ngoài."
    },
    {
        id: 93,
        source: "Bộ 3",
        question: "Một học sinh lớp 11 thường xuyên có thái độ tự cao, coi thường bạn bè xung quanh, nhưng đôi khi lại rơi vào trạng thái tự ti, phê phán gay gắt những khuyết điểm nhỏ của bản thân. Đặc điểm tự ý thức nào của học sinh THPT giải thích hiện tượng này?",
        options: [
            "Học sinh THPT hoàn toàn phụ thuộc vào nhận xét của người khác nên không có tiêu chuẩn tự đánh giá.",
            "Học sinh THPT thường có xu hướng cường điệu hóa khi tự đánh giá ưu điểm hoặc nhược điểm của mình.",
            "Khả năng tự ý thức của học sinh THPT mới chỉ dừng lại ở việc nhận thức hình ảnh thể chất bên ngoài.",
            "Sự phát triển tự ý thức ở lứa tuổi này diễn ra thụ động, thiếu tính độc lập trong phân tích bản thân."
        ],
        answer: 1,
        explanation: "Tự ý thức của học sinh THPT (tuổi đầu thanh niên) phát triển mạnh mẽ và mang tính chất sâu sắc, hướng vào phẩm chất nhân cách bên trong nhưng chưa thật sự ổn định và khách quan. Các em dễ rơi vào xu hướng cường điệu hóa (phóng đại) khi tự đánh giá bản thân: khi nhìn vào ưu điểm dễ sinh ra tự cao, kiêu ngạo; ngược lại khi đối diện với sai sót hay khuyết điểm nhỏ lại dễ bi quan, tự ti và phê phán bản thân một cách gay gắt."
    },
    {
        id: 94,
        source: "Bộ 3",
        question: "Nhằm hạn chế tác động tiêu cực từ các nhóm, hội tự phát ngoài nhà trường đối với học sinh THPT, nhà trường và giáo viên cần thực hiện giải pháp nào sau đây?",
        options: [
            "Tổ chức các hoạt động tập thể trong nhà trường phong phú, sinh động để thu hút tính tích cực của các em.",
            "Ban hành nội quy cấm học sinh tham gia bất kỳ hoạt động giao lưu nào ngoài phạm vi lớp học.",
            "Chia tách các nhóm bạn thân trong lớp thành nhiều tổ khác nhau để phá vỡ sự liên kết giữa các em.",
            "Yêu cầu phụ huynh giám sát toàn bộ thời gian rảnh rỗi của học sinh tại nhà sau giờ học chính khóa."
        ],
        answer: 0,
        explanation: "Nhu cầu giao tiếp, kết bạn, khẳng định bản thân và hòa nhập nhóm ở lứa tuổi THPT là nhu cầu tâm lý chính đáng và phát triển rất cao. Các biện pháp cấm đoán cực đoan, chia cắt máy móc hay kiểm soát chặt chẽ thái quá đều dễ gây phản ứng tâm lý chống đối và làm rạn nứt niềm tin. Giải pháp sư phạm đúng đắn nhất là tổ chức các câu lạc bộ, hoạt động tập thể lành mạnh, hấp dẫn ngay trong nhà trường để thu hút năng lượng tích cực và định hướng giá trị cho các em."
    },
    {
        id: 95,
        source: "Bộ 3",
        question: "Mức độ năng lực biểu thị việc con người hoàn thành có kết quả một công việc một cách sáng tạo gọi là gì?",
        options: [
            "Tài năng.",
            "Năng khiếu.",
            "Năng lực.",
            "Thiên tài."
        ],
        answer: 0,
        explanation: "Trong Tâm lý học, các mức độ phát triển của năng lực được phân chia rõ ràng: Năng khiếu là những mầm mống, dấu hiệu ban đầu báo hiệu khả năng phát triển; Năng lực là mức độ hoàn thành có kết quả một hoạt động nhất định; Tài năng là mức độ năng lực cao hơn, biểu thị sự hoàn thành công việc có kết quả xuất sắc và mang tính sáng tạo; Thiên tài là mức độ cao nhất, kiệt xuất nhất của tài năng, tạo ra những giá trị mang ý nghĩa lịch sử và thời đại."
    },
    {
        id: 96,
        source: "Bộ 3",
        question: "Sau khi kết thúc giờ giảng trên lớp, một giáo viên vẫn tiếp tục trăn trở suy nghĩ về cách giải thích một khái niệm khó sao cho học sinh dễ hiểu hơn ở tiết sau. Hiện tượng này minh họa cho đặc điểm nào của lao động sư phạm?",
        options: [
            "Tính tái sản xuất mở rộng sức lao động xã hội của hoạt động dạy học.",
            "Tính nghệ thuật trong biểu đạt ngôn ngữ và cử chỉ của người thầy giáo.",
            "Tính quán tính của trí tuệ trong nghề lao động trí óc chuyên nghiệp.",
            "Tính chất đóng khung về mặt không gian và thời gian của nghề dạy học."
        ],
        answer: 2,
        explanation: "Lao động sư phạm là một dạng lao động trí óc đặc thù nên không bị đóng khung cứng nhắc trong thời gian lên lớp hay không gian bục giảng. Nhờ tính quán tính của trí tuệ nghề nghiệp, tư duy của người giáo viên vẫn tiếp tục vận hành ngay cả sau khi hết tiết dạy để trăn trở, phân tích và tìm tòi phương pháp truyền đạt tối ưu nhất cho học sinh."
    },
    {
        id: 97,
        source: "Bộ 3",
        question: "Trong dạy học, để nâng cao hiệu quả ôn tập gìn giữ tri thức lâu dài cho học sinh, giải pháp nào dưới đây là đúng đắn?",
        options: [
            "Chỉ tập trung ôn tập khi bài học đã bị quên hoàn toàn để kích hoạt trí nhớ khai thông.",
            "Chỉ ôn tập duy nhất một môn học cố định cho đến khi thuộc lòng mới chuyển sang môn khác để tránh hiện tượng lây lan cảm xúc.",
            "Ôn tập ngay sau khi học, ôn rải rác, ôn bằng cách tái hiện và thay đổi hình thức ôn.",
            "Áp dụng phương pháp gìn giữ tiêu cực bằng cách đọc đi đọc lại tài liệu liên tục trong nhiều giờ liền mà không giải trí."
        ],
        answer: 2,
        explanation: "Theo quy luật của sự quên (đường cong quên Ebbinghaus), tốc độ quên diễn ra nhanh nhất ngay sau khi vừa tiếp nhận thông tin và giảm dần về sau. Do đó, để củng cố trí nhớ bền vững, cần tổ chức ôn tập sớm ngay sau khi học, chia nhỏ thời gian ôn (ôn rải rác thay vì ôn dồn dập), tích cực vận dụng hình thức tái hiện (tự nhớ lại, tự diễn đạt) và đa dạng hóa cách thức ôn tập."
    },
    {
        id: 98,
        source: "Bộ 3",
        question: "Loại chú ý nào được thực hiện nhằm hướng tới một mục tiêu xác định từ trước và đòi hỏi chủ thể phải có sự nỗ lực của ý chí?",
        options: [
            "Chú ý có chủ định.",
            "Chú ý sau chủ định.",
            "Chú ý trước chủ định.",
            "Chú ý không chủ định."
        ],
        answer: 0,
        explanation: "Chú ý có chủ định là loại chú ý có mục đích được đặt ra từ trước và đòi hỏi chủ thể phải có sự nỗ lực nhất định của ý chí để khắc phục khó khăn, duy trì sự tập trung vào đối tượng. Điều này phân biệt rõ với chú ý không chủ định (xảy ra tự nhiên do đặc điểm mới lạ, hấp dẫn của kích thích) và chú ý sau chủ định (nảy sinh từ chú ý có chủ định nhưng khi đã say mê thì không còn đòi hỏi nỗ lực ý chí căng thẳng)."
    },
    {
        id: 99,
        source: "Bộ 3",
        question: "Trong giờ học, một giáo viên thường nói quá nhanh, phát âm thiếu mạch lạc và sử dụng nhiều từ ngữ địa phương khó hiểu khiến học sinh nhanh mệt mỏi và mất tập trung. Hạn chế này thuộc về mặt nào của năng lực ngôn ngữ sư phạm?",
        options: [
            "Mặt hình thức biểu đạt của ngôn ngữ.",
            "Mặt nội dung thông tin của ngôn ngữ.",
            "Mặt định hướng nhận thức của ngôn ngữ.",
            "Mặt lập luận logic của ngôn ngữ."
        ],
        answer: 0,
        explanation: "Năng lực ngôn ngữ của người thầy giáo bao gồm hai phương diện thống nhất là nội dung ngôn ngữ và hình thức biểu đạt ngôn ngữ. Các yếu tố như tốc độ nói, nhịp điệu, âm lượng, độ chuẩn xác trong phát âm và cách lựa chọn từ ngữ phổ thông dễ hiểu thuộc về mặt hình thức truyền đạt của ngôn ngữ sư phạm."
    },
    {
        id: 100,
        source: "Bộ 3",
        question: "Tâm lí người là sản phẩm của quá trình nào dưới đây?",
        options: [
            "Quá trình con người không tham gia các hoạt động xã hội.",
            "Sự tiến hóa tự nhiên hoàn toàn độc lập của các bản năng động vật.",
            "Sự biến đổi tự phát của các tế bào vỏ não theo thời gian.",
            "Hoạt động và giao tiếp của con người trong các mối quan hệ xã hội."
        ],
        answer: 3,
        explanation: "Theo quan điểm của Tâm lý học hoạt động, tâm lý người mang bản chất xã hội – lịch sử. Bộ não người chỉ là cơ sở vật chất tự nhiên; tâm lý người chỉ được hình thành, bộc lộ và phát triển thông qua chính quá trình con người hoạt động thực tiễn và giao tiếp trong các mối quan hệ xã hội."
    },
    {
        id: 101,
        source: "Bộ 3",
        question: "Khi rèn luyện kỹ năng giải toán có lời văn cho học sinh, giáo viên hướng dẫn các em cách tóm tắt đề bài để nhận diện yếu tố đã cho, yếu tố cần tìm và lập sơ đồ mối quan hệ giữa chúng. Biện pháp này nhằm mục đích gì?",
        options: [
            "Loại bỏ hoàn toàn vai trò của tri thức lý thuyết trong quá trình giải quyết nhiệm vụ học tập.",
            "Rèn luyện trí nhớ máy móc giúp học sinh ghi nhớ nguyên văn các dạng đề bài đã từng làm.",
            "Giúp học sinh xây dựng mô hình khái quát để giải quyết các bài tập cùng loại một cách hệ thống.",
            "Hình thành kỹ xảo tính toán tự động hóa mà không cần đến sự kiểm soát của ý thức."
        ],
        answer: 2,
        explanation: "Việc tóm tắt đề bài, tách bạch cái đã biết với cái cần tìm và biểu diễn mối quan hệ giữa chúng bằng sơ đồ là thao tác mô hình hóa trong tư duy. Biện pháp này giúp học sinh thoát khỏi các chi tiết vụn vặt cụ thể để nắm bắt được cấu trúc logic chung của dạng bài, từ đó hình thành phương pháp giải khái quát áp dụng cho các bài tập cùng loại."
    },
    {
        id: 102,
        source: "Bộ 3",
        question: "Tư duy không phản ánh trực tiếp mà phản ánh gián tiếp sự vật hiện tượng. Tính gián tiếp của tư duy được cố định và biểu đạt rõ nhất qua phương tiện nào?",
        options: [
            "Ngôn ngữ.",
            "Các phản xạ không điều kiện.",
            "Biểu tượng của trí nhớ.",
            "Các cơ quan phân tích cảm giác."
        ],
        answer: 0,
        explanation: "Tư duy luôn có mối quan hệ mật thiết với ngôn ngữ. Ngôn ngữ là phương tiện vật chất hóa kết quả của tư duy (khái niệm, phán đoán, suy lý), đồng thời là công cụ để con người tiến hành các thao tác tư duy và biểu đạt tính gián tiếp, khái quát của quá trình nhận thức lý tính."
    },
    {
        id: 103,
        source: "Bộ 3",
        question: "Mục tiêu cao đẹp, hình ảnh mẫu mực tương đối hoàn chỉnh có sức lôi cuốn con người vươn tới gọi là gì?",
        options: [
            "Lí tưởng.",
            "Niềm tin.",
            "Khí chất.",
            "Hứng thú."
        ],
        answer: 0,
        explanation: "Lí tưởng là một mục tiêu cao đẹp, một hình ảnh mẫu mực, tương đối hoàn chỉnh có sức lôi cuốn mạnh mẽ con người vươn tới. Trong cấu trúc xu hướng nhân cách, lí tưởng là biểu hiện tập trung nhất, giữ vai trò định hướng và là động lực tinh thần mạnh mẽ nhất thúc đẩy hoạt động của cá nhân."
    },
    {
        id: 104,
        source: "Bộ 3",
        question: "Trong quá trình hình thành hành động học tập, ba hình thức tồn tại cơ bản của một khái niệm khoa học diễn ra theo trình tự nào?",
        options: [
            "Hình thức vật chất → Hình thức tinh thần → Hình thức mã hóa.",
            "Hình thức mã hóa → Hình thức vật chất → Hình thức tinh thần.",
            "Hình thức vật chất → Hình thức mã hóa → Hình thức tinh thần.",
            "Hình thức tinh thần → Hình thức mã hóa → Hình thức vật chất."
        ],
        answer: 2,
        explanation: "Theo lý thuyết hình thành hành động trí tuệ theo giai đoạn (P.Ia. Galperin) và lý thuyết hoạt động học tập (V.V. Davydov), quá trình chuyển hóa khái niệm từ bên ngoài vào bên trong tâm lý người học diễn ra qua ba hình thức cơ bản theo trình tự: bắt đầu từ hành động với đối tượng vật chất (hoặc vật chất hóa), chuyển sang hình thức mã hóa (ký hiệu, sơ đồ, mô hình, ngôn ngữ), và cuối cùng chuyển vào bên trong thành hình thức tinh thần (tư duy độc lập)."
    },
    {
        id: 105,
        source: "Bộ 3",
        question: "Khi giáo viên đặt câu hỏi bất ngờ trên lớp, một nam sinh lớp 8 thường trả lời ngập ngừng, câu cú cộc lốc, nhát gừng dù em đó nắm được bài. Nguyên nhân tâm sinh lý trực tiếp của hiện tượng này là gì?",
        options: [
            "Khả năng tư duy trừu tượng của học sinh THCS chưa phát triển nên không thể diễn đạt ý nghĩ.",
            "Vốn từ vựng của học sinh THCS bị thu hẹp lại do sự thay đổi đột ngột về môi trường học tập.",
            "Học sinh THCS có tâm lý cố tình che giấu kiến thức trước tập thể để tỏ ra mình là người lớn.",
            "Phản xạ có điều kiện với tín hiệu trực tiếp hình thành nhanh hơn phản xạ với tín hiệu từ ngữ."
        ],
        answer: 3,
        explanation: "Ở lứa tuổi thiếu niên (THCS), trong hoạt động thần kinh cấp cao có sự thay đổi tạm thời về mối tương quan giữa hai hệ thống tín hiệu: phản xạ có điều kiện đối với các tín hiệu trực tiếp (hình ảnh, âm thanh cụ thể) hình thành nhanh hơn so với các tín hiệu từ ngữ (hệ thống tín hiệu thứ hai). Do đó, khi bị đặt câu hỏi bất ngờ, các em thường gặp khó khăn trong việc huy động ngôn ngữ tức thời, dẫn đến nói năng ngập ngừng, nhát gừng, cộc lốc."
    },
    {
        id: 106,
        source: "Bộ 3",
        question: "Một hành vi được đánh giá là \"hành vi đạo đức\" khi hội tụ đầy đủ ba tiêu chuẩn nào sau đây?",
        options: [
            "Tính truyền thống, tính pháp lý và tính kỷ luật.",
            "Tính cảm tính, tính tự phát và tính cá nhân hóa.",
            "Tính tự giác, tính có ích và tính không vụ lợi.",
            "Tính bắt buộc, tính phổ biến và tính hiệu quả kinh tế."
        ],
        answer: 2,
        explanation: "Theo Tâm lý học đạo đức, một hành vi của cá nhân chỉ được coi là hành vi đạo đức đích thực khi thỏa mãn đồng thời ba tiêu chuẩn: Tính tự giác (xuất phát từ nhận thức, tình cảm và ý chí tự nguyện của chủ thể chứ không phải bị ép buộc), Tính có ích (mang lại lợi ích cho người khác, cho tập thể và xã hội), và Tính không vụ lợi (không nhằm mưu cầu lợi ích cá nhân ích kỷ)."
    },
    {
        id: 107,
        source: "Bộ 3",
        question: "Học sinh học thuộc bài bằng cách lặp đi lặp lại từng câu chữ một cách đơn thuần mà không hiểu mối liên hệ logic bên trong của nội dung. Việc học này xuất phát từ hình thức ghi nhớ nào?",
        options: [
            "Ghi nhớ tích cực.",
            "Ghi nhớ máy móc.",
            "Ghi nhớ có ý nghĩa.",
            "Ghi nhớ có chủ định logic."
        ],
        answer: 1,
        explanation: "Ghi nhớ máy móc là loại ghi nhớ dựa trên sự lặp đi lặp lại tài liệu một cách giản đơn, hình thức (như học vẹt) mà người học không cần hiểu nội dung cũng như mối liên hệ bản chất, logic bên trong giữa các phần của tài liệu."
    },
    {
        id: 108,
        source: "Bộ 3",
        question: "Nguyên nhân cốt lõi dẫn đến sự xung đột trong giao tiếp giữa học sinh THCS với người lớn là gì?",
        options: [
            "Người lớn vẫn duy trì kiểu quan hệ áp đặt như với trẻ nhỏ, mâu thuẫn với cảm giác trưởng thành của các em.",
            "Hoạt động học tập ở bậc THCS quá nặng nề khiến các em luôn rơi vào trạng thái căng thẳng thần kinh kéo dài.",
            "Học sinh THCS có sự suy giảm đột ngột về năng lực tư duy logic nên không hiểu được yêu cầu của người lớn.",
            "Các em chịu sự chi phối hoàn toàn bởi nhóm bạn tự phát nên cố tình chống đối mọi quy định của gia đình."
        ],
        answer: 0,
        explanation: "Cấu tạo tâm lý mới trung tâm và quan trọng nhất của lứa tuổi thiếu niên (THCS) là \"cảm giác mình đã là người lớn\". Các em khao khát được người lớn tôn trọng, tin tưởng và đối xử bình đẳng. Xung đột nảy sinh khi cha mẹ, thầy cô vẫn giữ thói quen áp đặt, ra lệnh và đối xử với các em như trẻ con."
    },
    {
        id: 109,
        source: "Bộ 3",
        question: "Cùng xem một bức tranh nghệ thuật, người yêu hội họa thì trầm trồ khen ngợi, người không am hiểu thì cảm thấy bình thường. Hiện tượng này chứng minh đặc điểm nào của tâm lí người?",
        options: [
            "Tâm lí người mang tính di truyền sinh học.",
            "Trạng thái tâm lí không thay đổi theo thời gian.",
            "Tâm lí người phản ánh vật lí thụ động.",
            "Hình ảnh tâm lí mang tính chủ thể."
        ],
        answer: 3,
        explanation: "Tâm lý người là sự phản ánh hiện thực khách quan vào não người thông qua lăng kính chủ quan của mỗi cá nhân. Cùng một khách thể tác động (bức tranh), nhưng tùy thuộc vào vốn sống, trình độ hiểu biết, nhu cầu, hứng thú và trạng thái tâm lý riêng mà mỗi chủ thể tạo ra những hình ảnh tâm lý và rung cảm khác nhau."
    },
    {
        id: 110,
        source: "Bộ 3",
        question: "Khi sáng tạo nên hình tượng nhân vật Chị Dậu trong tác phẩm Tắt đèn, nhà văn Ngô Tất Tố đã không mô tả nguyên mẫu một người phụ nữ cụ thể ngoài đời, mà tổng hợp những phẩm chất đặc trưng, tiêu biểu nhất của người nông dân Việt Nam trước Cách mạng tháng Tám. Phương pháp sáng tạo hình ảnh mới này trong tưởng tượng được gọi là gì?",
        options: [
            "Liên hợp.",
            "Chắp ghép.",
            "Điển hình hóa.",
            "Loại suy."
        ],
        answer: 2,
        explanation: "Điển hình hóa là cách sáng tạo hình ảnh mới bằng cách tổng hợp những thuộc tính, phẩm chất tiêu biểu, đặc trưng nhất của một lớp người, một tầng lớp xã hội hay một nhóm sự vật hiện tượng. Phương pháp này được sử dụng phổ biến trong văn học, nghệ thuật để xây dựng nên các nhân vật điển hình như Chị Dậu, Chí Phèo, Lão Hạc..."
    },
    {
        id: 111,
        source: "Bộ 3",
        question: "Khi cần chọn trang phục dạo phố hay bàn về sở thích âm nhạc, em H (học sinh lớp 12) luôn hỏi ý kiến nhóm bạn thân; nhưng khi quyết định chọn trường đại học, em lại lắng nghe và coi trọng lời khuyên của cha mẹ. Hiện tượng này chứng tỏ điều gì?",
        options: [
            "Trong giao tiếp tự do, các em hướng về bạn bè; nhưng với giá trị sống sâu sắc, cha mẹ có ảnh hưởng mạnh hơn.",
            "Thế giới quan của học sinh THPT chưa được hình thành nên các em buộc phải dựa dẫm vào gia đình.",
            "Học sinh THPT chưa có tính độc lập trong tư duy nên luôn dao động trước các quyết định quan trọng.",
            "Mối quan hệ với bạn cùng tuổi ở lứa tuổi THPT không còn giữ vai trò quan trọng như ở bậc THCS."
        ],
        answer: 0,
        explanation: "Ở tuổi đầu thanh niên (học sinh THPT), giao tiếp của các em có sự phân hóa rõ rệt theo lĩnh vực: trong sinh hoạt đời thường, thời trang, giải trí, sở thích cá nhân, các em chịu ảnh hưởng nhiều từ bạn bè đồng trang lứa; nhưng đối với những vấn đề trọng đại liên quan đến định hướng tương lai, nghề nghiệp và giá trị sống bền vững, cha mẹ và người lớn vẫn giữ vai trò tham vấn có sức ảnh hưởng quyết định."
    },
    {
        id: 112,
        source: "Bộ 3",
        question: "Quy luật nào biểu hiện khả năng thay đổi độ nhạy cảm của cảm giác cho phù hợp với sự thay đổi của cường độ kích thích?",
        options: [
            "Quy luật ảo ảnh cảm giác.",
            "Quy luật ngưỡng cảm giác.",
            "Quy luật tác động qua lại giữa các cảm giác.",
            "Quy luật thích ứng của cảm giác."
        ],
        answer: 3,
        explanation: "Quy luật thích ứng của cảm giác là khả năng thay đổi độ nhạy cảm của cơ quan phân tích cảm giác cho phù hợp với sự thay đổi của cường độ kích thích: khi cường độ kích thích tăng lên thì độ nhạy cảm giảm xuống, ngược lại khi cường độ kích thích giảm đi thì độ nhạy cảm tăng lên (ví dụ: từ chỗ sáng bước vào phòng tối, ban đầu không thấy gì nhưng sau vài phút mắt thích ứng dần và nhìn rõ hơn)."
    },
    {
        id: 113,
        source: "Bộ 3",
        question: "Theo I.P. Pavlov, cơ sở sinh lý của các kiểu khí chất là sự kết hợp giữa 3 thuộc tính nào của hai quá trình thần kinh cơ bản (hưng phấn và ức chế)?",
        options: [
            "Tính tự giác, tính ý chí và tính cảm xúc.",
            "Cường độ, tính cân bằng và tính linh hoạt.",
            "Chiều sâu, chiều rộng và độ bền vững.",
            "Biên độ, tần số và thời gian."
        ],
        answer: 1,
        explanation: "Nhà sinh lý học I.P. Pavlov đã chứng minh cơ sở sinh lý thần kinh của bốn kiểu khí chất (hăng hái, nóng nảy, bình thản, ưu tư) chính là sự kết hợp giữa ba thuộc tính cơ bản của hai quá trình hưng phấn và ức chế trên vỏ não: Cường độ (mạnh hay yếu), Tính cân bằng (cân bằng hay không cân bằng) và Tính linh hoạt (linh hoạt hay không linh hoạt/ì)."
    },
    {
        id: 114,
        source: "Bộ 3",
        question: "So với phản ánh nhận thức, phản ánh cảm xúc khác biệt căn bản ở điểm nào?",
        options: [
            "Phản ánh trực tiếp các thuộc tính bề ngoài của sự vật, hiện tượng khi chúng đang tác động vào các giác quan.",
            "Phản ánh thuộc tính bản chất và các mối liên hệ có tính quy luật của hiện thực khách quan dưới hình thức các khái niệm, phán đoán.",
            "Phản ánh mối quan hệ giữa các sự vật với nhu cầu và động cơ dưới hình thức những rung động.",
            "Phản ánh kinh nghiệm đã qua của cá nhân dưới dạng các biểu tượng và hình ảnh được lưu giữ trong bộ não."
        ],
        answer: 2,
        explanation: "Nếu nhận thức phản ánh bản thân các thuộc tính, bản chất và quy luật của sự vật, hiện tượng dưới hình thức hình ảnh, biểu tượng, khái niệm; thì đời sống tình cảm (xúc cảm) phản ánh mối quan hệ giữa sự vật, hiện tượng với nhu cầu và động cơ của chủ thể thông qua những rung động, trải nghiệm thái độ."
    },
    {
        id: 115,
        source: "Bộ 3",
        question: "Trong cấu trúc nhân cách của người thầy giáo, phẩm chất nào được xác định là \"hạt nhân\", giữ vai trò trung tâm định hướng toàn bộ hoạt động sư phạm?",
        options: [
            "Năng lực chế biến tài liệu.",
            "Năng lực giao tiếp sư phạm.",
            "Thế giới quan khoa học.",
            "Lý tưởng đào tạo thế hệ trẻ."
        ],
        answer: 3,
        explanation: "Trong cấu trúc nhân cách người giáo viên, lý tưởng đào tạo thế hệ trẻ được xem là hạt nhân giữ vai trò định hướng toàn bộ nhân cách và hoạt động nghề nghiệp của người thầy. Chính lý tưởng này tạo nên lòng yêu nghề, mến trẻ, tinh thần tận tụy và động lực giúp giáo viên vượt qua mọi khó khăn trong sự nghiệp trồng người."
    },
    {
        id: 116,
        source: "Bộ 3",
        question: "Trạng thái cảm xúc có cường độ trung bình hoặc yếu, tồn tại khá lâu và làm nền cho các hoạt động khác là gì?",
        options: [
            "Stress.",
            "Xúc động.",
            "Cảm xúc.",
            "Tâm trạng."
        ],
        answer: 3,
        explanation: "Tâm trạng là một trạng thái xúc cảm có cường độ vừa phải hoặc yếu, tồn tại trong khoảng thời gian tương đối dài (vài giờ, vài ngày, thậm chí hàng tuần), không rõ nguyên nhân trực tiếp ngay lúc đó và tạo thành phông nền chi phối toàn bộ hoạt động, nhận thức và ứng xử của con người."
    },
    {
        id: 117,
        source: "Bộ 3",
        question: "Khi tổ chức giáo dục đạo đức cho một tập thể lớp, giáo viên không chỉ dừng lại ở việc rèn luyện hành vi bên ngoài mà phải chú trọng hình thành hệ động cơ đạo đức cho học sinh vì lý do nào?",
        options: [
            "Hành vi bên ngoài luôn phản ánh chính xác tuyệt đối bản chất đạo đức bên trong của mọi học sinh.",
            "Học sinh chỉ cần có động cơ đạo đức tốt thì sẽ tự động có kỹ năng ứng xử khéo léo trong mọi tình huống.",
            "Việc hình thành động cơ đạo đức dễ thực hiện hơn nhiều so với việc uốn nắn các thói quen hành vi.",
            "Động cơ đạo đức quyết định chiều hướng tâm lý và tạo ra động lực bên trong thúc đẩy hành vi tự giác."
        ],
        answer: 3,
        explanation: "Cùng một hành vi biểu hiện bên ngoài nhưng có thể xuất phát từ những động cơ hoàn toàn khác nhau (vì lợi ích tập thể hoặc vì đối phó, vụ lợi). Chỉ khi hình thành được hệ động cơ đạo đức đúng đắn, học sinh mới có động lực nội tại bền vững để thực hiện hành vi đạo đức một cách tự giác ngay cả khi không có sự giám sát."
    },
    {
        id: 118,
        source: "Bộ 3",
        question: "Tri giác của con người bị quy định bởi các nhân tố như: nhu cầu; hứng thú; tình cảm; kinh nghiệm). Biểu hiện này thể hiện quy luật nào của tri giác?",
        options: [
            "Quy luật tính lựa chọn của tri giác.",
            "Quy luật tính ổn định của tri giác.",
            "Quy luật tổng giác.",
            "Quy luật đối tượng của tri giác."
        ],
        answer: 2,
        explanation: "Quy luật tổng giác chỉ ra rằng tri giác của con người không chỉ phụ thuộc vào đặc điểm của vật kích thích bên ngoài mà còn chịu sự quy định mạnh mẽ bởi nội dung đời sống tâm lý và đặc điểm nhân cách của chủ thể (nhu cầu, hứng thú, tình cảm, kinh nghiệm, vốn sống, tâm thế...)."
    },
    {
        id: 119,
        source: "Bộ 3",
        question: "Tưởng tượng là quá trình tâm lí phản ánh:",
        options: [
            "các thuộc tính bản chất của đối tượng khi chúng đang trực tiếp tác động vào các giác quan của ta.",
            "những cái chưa từng có trong kinh nghiệm của cá nhân bằng cách xây dựng hình ảnh mới trên cơ sở những biểu tượng đã có.",
            "riêng lẻ từng thuộc tính của sự vật hiện tượng khi chúng đang trực tiếp tác động vào các giác quan của ta.",
            "một cách trọn vẹn các thuộc tính của sự vật, hiện tượng khi chúng đang trực tiếp tác động vào các giác quan của ta."
        ],
        answer: 1,
        explanation: "Tưởng tượng là một quá trình tâm lý phản ánh những cái chưa từng có trong kinh nghiệm của cá nhân bằng cách xây dựng những hình ảnh mới trên cơ sở những biểu tượng đã có trong trí nhớ (khác với cảm giác phản ánh từng thuộc tính riêng lẻ trực tiếp và tri giác phản ánh trọn vẹn thuộc tính bề ngoài trực tiếp)."
    },
    {
        id: 120,
        source: "Bộ 3",
        question: "Theo quan điểm của Tâm lý học Mácxít, bản chất của sự phát triển tâm lý trẻ em được xác định là quá trình nào sau đây?",
        options: [
            "Sự tăng lên hoặc giảm đi đơn thuần về mặt số lượng các hiện tượng tâm lý có sẵn.",
            "Sự biến đổi về chất trong tâm lý thông qua hoạt động lĩnh hội nền văn hóa xã hội loài người.",
            "Sự chín muồi tự phát của các tiềm năng sinh vật được quy định sẵn bằng con đường di truyền.",
            "Sự ghi khắc thụ động các tác động từ môi trường xã hội lên cá nhân như một tờ giấy trắng."
        ],
        answer: 1,
        explanation: "Theo quan điểm của Tâm lý học Mácxít (L.S. Vygotsky, A.N. Leontiev), phát triển tâm lý trẻ em không phải là sự tăng lên hay giảm đi đơn thuần về số lượng, càng không phải là sự chín muồi sinh học tự phát hay tiếp nhận thụ động, mà là quá trình biến đổi về chất trong tâm lý thông qua hoạt động tích cực của trẻ nhằm lĩnh hội kinh nghiệm lịch sử – xã hội của loài người."
    },
    {
        id: 121,
        source: "Bộ 3",
        question: "Hiện tượng tâm lí diễn ra trong thời gian tương đối ngắn, có mở đầu, diễn biến và kết thúc rõ ràng được gọi là gì?",
        options: [
            "Quá trình tâm lí.",
            "Tiềm thức tâm lí.",
            "Thuộc tính tâm lí.",
            "Trạng thái tâm lí."
        ],
        answer: 0,
        explanation: "Căn cứ vào thời gian tồn tại và vị trí tương đối trong nhân cách, các hiện tượng tâm lý chia làm 3 loại: Quá trình tâm lý (diễn ra trong thời gian tương đối ngắn, có mở đầu, diễn biến và kết thúc rõ ràng như cảm giác, tri giác, tư duy, xúc cảm), Trạng thái tâm lý (diễn ra dài hơn, mở đầu và kết thúc không rõ ràng, làm nền cho các hiện tượng khác như chú ý, tâm trạng), và Thuộc tính tâm lý (ổn định, bền vững, khó hình thành và khó mất đi như xu hướng, tính cách, khí chất, năng lực)."
    },
    {
        id: 122,
        source: "Bộ 3",
        question: "Thuộc tính tâm lí nào của nhân cách bao hàm hệ thống các động lực quy định tính tích cực hoạt động và sự lựa chọn thái độ của cá nhân?",
        options: [
            "Tính cách.",
            "Xu hướng.",
            "Khí chất.",
            "Năng lực."
        ],
        answer: 1,
        explanation: "Xu hướng là thuộc tính tâm lý điển hình của cá nhân, bao hàm trong nó một hệ thống các động lực (nhu cầu, hứng thú, lý tưởng, thế giới quan, niềm tin) quy định tính tích cực hoạt động của cá nhân và sự lựa chọn thái độ của họ đối với hiện thực khách quan."
    },
    {
        id: 123,
        source: "Bộ 3",
        question: "Hiện tượng \"Nước chảy đá mòn\" là ví dụ minh họa cho loại phản ánh nào dưới đây?",
        options: [
            "Phản ánh tâm lí.",
            "Phản ánh hóa học.",
            "Phản ánh vật lí.",
            "Phản ánh sinh học."
        ],
        answer: 2,
        explanation: "\"Nước chảy đá mòn\" là sự tác động cơ học giữa dòng nước và tảng đá làm thay đổi hình dạng, kích thước bề ngoài của đá mà không làm biến đổi cấu trúc hóa học bên trong vật chất. Đây là biểu hiện đặc trưng của hình thức phản ánh vật lí (cơ học) ở giới tự nhiên vô sinh."
    },
    {
        id: 124,
        source: "Bộ 3",
        question: "Khi thực hiện năng lực tổ chức hoạt động sư phạm cho tập thể lớp trong năm học, giáo viên chủ nhiệm cần tuân thủ yêu cầu nào để kế hoạch giáo dục đạt hiệu quả cao nhất?",
        options: [
            "Chỉ tập trung tổ chức các hoạt động phong trào bề nổi để nâng cao thành tích thi đua của tập thể lớp.",
            "Giao toàn bộ khâu lập kế hoạch và kiểm tra thực hiện cho phụ huynh học sinh để tăng tính khách quan.",
            "Kết hợp mục tiêu trước mắt với lâu dài, đảm bảo tính nguyên tắc, tính linh hoạt và gắn với kiểm tra đánh giá.",
            "Lập kế hoạch cứng nhắc từ đầu năm và tuyệt đối không thay đổi dù tình hình thực tế của lớp biến động."
        ],
        answer: 2,
        explanation: "Để công tác tổ chức tập thể học sinh đạt hiệu quả giáo dục cao, kế hoạch của giáo viên chủ nhiệm phải đảm bảo tính khoa học và thực tiễn: gắn kết hài hòa giữa nhiệm vụ trước mắt với mục tiêu phát triển lâu dài, giữ vững nguyên tắc sư phạm nhưng vẫn linh hoạt điều chỉnh theo diễn biến thực tế của lớp, đồng thời luôn đi kèm cơ chế kiểm tra, đánh giá kịp thời."
    },
    {
        id: 125,
        source: "Bộ 3",
        question: "Khi tổ chức hoạt động giáo dục cho học sinh THCS, người giáo viên cần xây dựng mối quan hệ với các em dựa trên nguyên tắc cốt lõi nào?",
        options: [
            "Trao toàn quyền tự quyết cho học sinh trong mọi hoạt động để phát huy tối đa cảm giác trưởng thành.",
            "Duy trì uy quyền tuyệt đối của người lớn, yêu cầu học sinh phục tùng vô điều kiện mọi mệnh lệnh đề ra.",
            "Áp dụng các hình thức xử phạt nghiêm khắc ngay khi học sinh có biểu hiện bướng bỉnh, bất bình.",
            "Tôn trọng tính độc lập, quyền bình đẳng của các em đồng thời khéo léo, tế nhị định hướng khi cần thiết."
        ],
        answer: 3,
        explanation: "Do đặc điểm \"cảm giác mình đã là người lớn\", học sinh THCS rất nhạy cảm với thái độ của người lớn. Giáo viên không nên áp đặt mệnh lệnh hay buông lỏng hoàn toàn, mà cần ứng xử theo nguyên tắc tôn trọng tính độc lập, đối xử bình đẳng như người bạn lớn, đồng thời khéo léo, tế nhị dẫn dắt, định hướng để bù đắp sự thiếu hụt về kinh nghiệm sống của các em."
    },
    {
        id: 126,
        source: "Bộ 3",
        question: "Để rèn luyện và phát triển tư duy khoa học cho học sinh THCS trong quá trình dạy học, giáo viên cần ưu tiên thực hiện biện pháp sư phạm nào?",
        options: [
            "Chỉ sử dụng các phương tiện trực quan sinh động vì tư duy của thiếu niên chưa có khả năng khái quát hóa.",
            "Giảm bớt các bài tập đòi hỏi phân tích phức tạp để tránh gây căng thẳng cho hệ thần kinh của các em.",
            "Khuyến khích học sinh lập luận, tự chứng minh vấn đề và vận dụng tri thức giải quyết tình huống mới.",
            "Yêu cầu học sinh học thuộc lòng nguyên văn các định nghĩa trong sách giáo khoa để đảm bảo tính chính xác."
        ],
        answer: 2,
        explanation: "Ở bậc THCS, hoạt động học tập đòi hỏi khả năng tư duy trừu tượng – logic phát triển mạnh. Giáo viên cần tạo điều kiện cho học sinh chủ động phân tích, tổng hợp, lập luận chặt chẽ, tự chứng minh các mệnh đề khoa học và vận dụng tri thức vào tình huống mới thay vì lối học thuộc lòng thụ động."
    },
    {
        id: 127,
        source: "Bộ 3",
        question: "Tâm lí người là sản phẩm của hoạt động và giao tiếp. Để hình thành và phát triển tâm lí cho học sinh, người thầy giáo cần làm gì?",
        options: [
            "Tổ chức lớp học theo một kiểu nhất định để học sinh tự học và trình bày kết quả trước lớp.",
            "Yêu cầu học sinh ngồi nghe giảng, làm bài tập suốt thời gian trên lớp.",
            "Tổ chức đa dạng các hoạt động thực tiễn và mối quan hệ giao tiếp tích cực cho học sinh.",
            "Tránh tổ chức các hoạt động nhóm và sinh hoạt tập thể."
        ],
        answer: 2,
        explanation: "Vì tâm lý người được hình thành và phát triển thông qua chính hoạt động và giao tiếp của cá nhân, nên trong quá trình dạy học và giáo dục, giáo viên cần tổ chức phong phú các hoạt động học tập, trải nghiệm thực tiễn và mở rộng môi trường giao tiếp tích cực để phát huy vai trò chủ thể của học sinh."
    },
    {
        id: 128,
        source: "Bộ 3",
        question: "Một đứa trẻ từ nhỏ bị lạc trong rừng và được bầy sói nuôi dưỡng, khi được tìm thấy không biết nói ngôn ngữ loài người, chỉ đi bằng bốn chân và có hành vi như con vật. Hiện tượng này chứng minh luận điểm nào?",
        options: [
            "Tâm lý người không phải là chức năng của não, não người không có chức năng phản ánh hiện thực khách quan.",
            "Tâm lý người là chức năng của não, cấu trúc của bộ não là cái quyết định.",
            "Tâm lí người do bẩm sinh di truyền mà có, yếu tố di truyền sinh học là cái quyết định.",
            "Tâm lí người có nguồn gốc là thế giới khách quan, trong đó nguồn gốc xã hội là cái quyết định."
        ],
        answer: 3,
        explanation: "Trường hợp trẻ em bị bầy thú nuôi dưỡng cho thấy: dù đứa trẻ có bộ não sinh học bình thường và di truyền của loài người, nhưng nếu tách rời khỏi môi trường xã hội loài người, không được giao tiếp và hoạt động trong xã hội thì tâm lý người, ngôn ngữ và nhân cách vẫn không thể hình thành. Điều đó chứng minh nguồn gốc xã hội giữ vai trò quyết định sự hình thành tâm lý người."
    },
    {
        id: 129,
        source: "Bộ 3",
        question: "Một học sinh lớp 7 có chiều cao tăng vọt nhưng thường xuyên lóng ngóng, hay làm rơi vỡ đồ dùng học tập và dễ mệt mỏi khi lao động nặng. Hiện tượng này được giải thích bởi đặc điểm sinh lý nào?",
        options: [
            "Sự cốt hóa hoàn toàn của hệ xương khiến cơ thể mất đi tính linh hoạt trong các thao tác vận động.",
            "Quá trình ức chế trên vỏ não diễn ra quá mạnh làm kìm hãm sự phối hợp vận động của các chi.",
            "Hệ xương phát triển nhanh nhưng không cân đối với hệ cơ và hệ tim mạch phát triển chậm hơn.",
            "Tuyến sinh dục ngừng hoạt động tạm thời gây ra sự rối loạn chức năng điều khiển của tiểu não."
        ],
        answer: 2,
        explanation: "Trong giai đoạn dậy thì của lứa tuổi thiếu niên (THCS), cơ thể phát triển mạnh nhưng thiếu cân đối: hệ xương (đặc biệt là xương ống tay, chân) dài ra rất nhanh trong khi hệ cơ phát triển chậm hơn, đồng thời tim lớn nhanh nhưng đường kính mạch máu phát triển chưa tương xứng. Sự mất cân đối tạm thời này khiến các em dễ lóng ngóng, vụng về và nhanh mệt khi vận động."
    },
    {
        id: 130,
        source: "Bộ 3",
        question: "Học sinh có kiểu khí chất \"Ưu tư\" khi bị phê bình gay gắt trước tập thể thường có phản ứng tủi thân, về nhà khóc một mình. Phản ứng này xuất phát từ đặc điểm tâm lí/thần kinh nào?",
        options: [
            "Hệ thần kinh mạnh, cân bằng, linh hoạt, nhịp độ tâm lí nhanh.",
            "Tính nhạy cảm cao, khả năng chịu đựng kích thích yếu và nhịp độ tâm lí chậm.",
            "Tính hướng ngoại trội hơn hướng nội, nhịp độ tâm lí nhanh.",
            "Khả năng thích ứng cực nhanh, nhịp độ tâm lí nhanh với hoàn cảnh mới."
        ],
        answer: 1,
        explanation: "Người có kiểu khí chất ưu tư tương ứng với kiểu thần kinh yếu (cả hưng phấn và ức chế đều yếu). Đặc điểm nổi bật của họ là tính nhạy cảm rất cao, khả năng chịu đựng tác động mạnh kém (dễ bị tổn thương trước lời phê bình gay gắt), nhịp độ tâm lý chậm nhưng cảm xúc diễn ra sâu sắc, bền bỉ và hướng nội."
    },
    {
        id: 131,
        source: "Bộ 3",
        question: "Biểu hiện của tự ý thức ở cá nhân là gì?",
        options: [
            "Phản ứng tự vệ khi gặp nguy hiểm trong tự nhiên.",
            "Bộc phát các hành động theo bản năng di truyền.",
            "Tự nhận thức, tự đánh giá và tự điều chỉnh, tự hoàn thiện bản thân.",
            "Bắt chước hành vi của người khác một cách tự động."
        ],
        answer: 2,
        explanation: "Tự ý thức là ý thức hướng vào chính bản thân mình, biến bản thân thành đối tượng nhận thức của chính mình. Biểu hiện đầy đủ của tự ý thức bao gồm ba mặt: tự nhận thức về đặc điểm cơ thể và tâm lý của mình, tự đánh giá thái độ và hành vi của bản thân, và tự điều chỉnh, tự giáo dục để hoàn thiện nhân cách."
    },
    {
        id: 132,
        source: "Bộ 3",
        question: "Khi mới đeo chiếc đồng hồ, ta cảm thấy rất rõ sự tiếp xúc của nó trên da. Nhưng chỉ một lúc sau, ta không còn cảm giác về sự tồn tại của chiếc đồng hồ đó nữa. Hiện tượng này minh chứng cho quy luật nào?",
        options: [
            "Quy luật phân phối chú ý.",
            "Quy luật ảo ảnh tri giác.",
            "Quy luật ngưỡng cảm giác.",
            "Quy luật thích ứng cảm giác."
        ],
        answer: 3,
        explanation: "Theo quy luật thích ứng cảm giác, khi một kích thích tác động liên tục, kéo dài với cường độ không đổi (sự tì đè nhẹ của dây đồng hồ lên da cổ tay), độ nhạy cảm của cảm giác xúc giác sẽ giảm dần cho đến khi mất hẳn cảm giác về sự tồn tại của kích thích đó."
    },
    {
        id: 133,
        source: "Bộ 3",
        question: "Để hình thành khái niệm khoa học cho học sinh theo đúng quy luật tâm lý học dạy học, bước đầu tiên giáo viên cần thực hiện trong tiết dạy là gì?",
        options: [
            "Đưa ra ngay định nghĩa chính xác của khái niệm để học sinh ghi chép và học thuộc.",
            "Yêu cầu học sinh làm ngay các bài tập vận dụng khái niệm vào những tình huống thực tiễn.",
            "Hệ thống hóa khái niệm mới vào mạng lưới các tri thức cũ mà học sinh đã được học trước đó.",
            "Tạo tình huống có vấn đề nhằm khơi dậy nhu cầu nhận thức và lòng khao khát tìm hiểu ở học sinh."
        ],
        answer: 3,
        explanation: "Trong quy trình tổ chức hình thành khái niệm khoa học cho học sinh theo Tâm lý học dạy học, khâu mở đầu tiên quyết là làm nảy sinh nhu cầu nhận thức của học sinh thông qua việc tạo tình huống có vấn đề. Chỉ khi có nhu cầu và động cơ nhận thức, học sinh mới tích cực tham gia vào các hành động phân tích, trừu tượng hóa để chiếm lĩnh khái niệm."
    },
    {
        id: 134,
        source: "Bộ 3",
        question: "Quá trình trí nhớ làm sống lại những nội dung đã ghi nhớ và gìn giữ mà không cần tri giác lại tài liệu gọi là:",
        options: [
            "Nhớ lại.",
            "Nhận lại.",
            "Học thuộc lòng.",
            "Thuật nhớ."
        ],
        answer: 0,
        explanation: "Trong giai đoạn tái hiện của trí nhớ có hai mức độ: Nhận lại là làm sống lại những hình ảnh, nội dung đã ghi nhớ khi tri giác lại chính đối tượng đó; Nhớ lại là khả năng làm sống lại những nội dung đã ghi nhớ và gìn giữ trong óc mà không cần tri giác lại đối tượng hoặc tài liệu."
    },
    {
        id: 135,
        source: "Bộ 3",
        question: "Nhằm duy trì hiệu quả loại chú ý đòi hỏi sự nỗ lực của ý chí (chú ý có chủ định) ở học sinh trong tiết học dài, biện pháp sư phạm nào sau đây là tối ưu nhất?",
        options: [
            "Tổ chức liên tục các hoạt động giải trí không liên quan đến nội dung bài học.",
            "Để học sinh tự do hoạt động cá nhân và không giao nhiệm vụ cụ thể trong giờ học.",
            "Áp dụng các hình thức đe dọa, xử phạt điểm nặng đối với học sinh không tập trung.",
            "Xác định rõ mục đích, nhiệm vụ học tập rõ ràng và kích thích động cơ, hứng thú học tập của học sinh."
        ],
        answer: 3,
        explanation: "Chú ý có chủ định phụ thuộc trực tiếp vào việc ý thức rõ ràng về mục đích hoạt động và thái độ, hứng thú của chủ thể đối với nhiệm vụ. Khi giáo viên nêu rõ mục tiêu học tập và khơi gợi được hứng thú nhận thức, chú ý có chủ định sẽ được duy trì bền vững và dễ dàng chuyển hóa thành chú ý sau chủ định, giúp học sinh tập trung sâu mà ít mệt mỏi."
    },
    {
        id: 136,
        source: "Bộ 3",
        question: "Muốn kích thích hoạt động tư duy tích cực và độc lập của học sinh trong giờ học, điều quan trọng nhất giáo viên cần làm là gì?",
        options: [
            "Yêu cầu học sinh giữ trật tự tuyệt đối và giơ tay phát biểu.",
            "Đọc chép thật nhanh toàn bộ nội dung tài liệu.",
            "Tạo ra hoàn cảnh (tình huống) có vấn đề vừa sức với học sinh.",
            "Đưa ra các câu hỏi quá khó vượt xa trình độ học sinh."
        ],
        answer: 2,
        explanation: "Tư duy chỉ nảy sinh khi con người gặp hoàn cảnh (tình huống) có vấn đề — tức tình huống chứa đựng mâu thuẫn giữa cái đã biết và cái cần tìm mà tri thức cũ chưa giải quyết được ngay. Tuy nhiên, tình huống đó phải nằm trong \"vùng phát triển gần\" (vừa sức với trình độ của học sinh) thì mới kích thích được các em tích cực suy nghĩ."
    },
    {
        id: 137,
        source: "Bộ 3",
        question: "Kiểu khí chất nào có đặc điểm phản ứng mạnh mẽ, dễ bị kích động, làm việc nhiệt tình sôi nổi nhưng dễ chán nản khi gặp thất bại?",
        options: [
            "Nóng nảy.",
            "Bình thản.",
            "Ưu tư.",
            "Hăng hái."
        ],
        answer: 0,
        explanation: "Khí chất nóng nảy tương ứng với kiểu thần kinh mạnh, không cân bằng (quá trình hưng phấn mạnh hơn quá trình ức chế). Người có khí chất này thường hành động mạnh mẽ, quyết liệt, bộc trực, làm việc đầy nhiệt huyết sôi nổi nhưng dễ bị kích động, thiếu kiềm chế và dễ nản chí khi gặp trở ngại, thất bại."
    },
    {
        id: 138,
        source: "Bộ 3",
        question: "Hai nhân tố nào đóng vai trò động lực chủ đạo nào mà bộ não của vượn đã tiến hóa thành bộ óc con người, từ đó dẫn đến sự nảy sinh và phát triển của ý thức theo quan điểm Mác – Lê nin?",
        options: [
            "Kinh tế và chính trị.",
            "Khí hậu và môi trường sống.",
            "Lao động và ngôn ngữ.",
            "Kinh tế và xã hội."
        ],
        answer: 2,
        explanation: "Theo quan điểm của chủ nghĩa Mác – Lênin (Ph. Ăngghen), chính lao động và ngôn ngữ là hai sức kích thích chủ yếu đã biến bộ não của loài vượn cổ dần tiến hóa thành bộ óc của con người hiện đại, đồng thời là nguồn gốc xã hội trực tiếp làm nảy sinh và phát triển ý thức con người."
    },
    {
        id: 139,
        source: "Bộ 3",
        question: "Khi giải bài toán vẽ 3 đường thẳng đi qua 4 điểm mà không nhấc bút, nhiều học sinh không giải được vì cứ cố gắng vẽ các đường thẳng nằm gọn trong phạm vi 4 điểm đó. Nguyên nhân nào cản trở sự hình thành kỹ năng giải bài tập này?",
        options: [
            "Nội dung bài toán quá trừu tượng vượt quá ngưỡng nhận thức của học sinh.",
            "Sự suy giảm khả năng tập trung chú ý do tác động của môi trường xung quanh.",
            "Sự ảnh hưởng tiêu cực của tâm thế và thói quen tư duy rập khuôn có sẵn.",
            "Sự thiếu hụt tri thức lý thuyết cơ bản về hình học phẳng của học sinh."
        ],
        answer: 2,
        explanation: "Trong quá trình giải quyết vấn đề, tâm thế (khuynh hướng sẵn sàng hành động theo cách thức đã quen thuộc) và tính rập khuôn của tư duy khiến học sinh tự giới hạn đường vẽ trong phạm vi hình vuông tạo bởi 4 điểm, cản trở việc mở rộng nét vẽ ra ngoài phạm vi đó để tìm lời giải đúng."
    },
    {
        id: 140,
        source: "Bộ 3",
        question: "Câu tục ngữ \"Yêu nhau yêu cả đường đi, ghét nhau ghét cả tông chi họ hàng\" là biểu hiện của quy luật tình cảm nào?",
        options: [
            "Quy luật di chuyển.",
            "Quy luật pha trộn.",
            "Quy luật lây lan.",
            "Quy luật thích ứng."
        ],
        answer: 0,
        explanation: "Quy luật di chuyển của tình cảm là hiện tượng tình cảm, xúc cảm của con người có thể lan truyền, chuyển dịch từ đối tượng (hoặc con người) này sang các đối tượng, sự vật hay con người khác có liên quan đến đối tượng gây nên tình cảm ban đầu."
    }
```[cite: 5]


];

///////

