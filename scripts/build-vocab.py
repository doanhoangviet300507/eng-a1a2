"""BA-01 đợt 1 — sinh data/curriculum/vocab_items.csv từ danh sách biên soạn tay bên dưới.
Định dạng mỗi dòng: word|pos|meaning_vi  (nhóm theo topic). Chạy: python3 scripts/build-vocab.py
Đợt 2 (trước 04/12) bổ sung T06–T14 để đạt 500–1.000 từ.
"""
import csv, pathlib, sys

SRC = "Tự biên soạn — công ty sở hữu"

DATA = {
"T00": """I|pron|tôi
you|pron|bạn
he|pron|anh ấy, ông ấy
she|pron|cô ấy, bà ấy
it|pron|nó
we|pron|chúng tôi, chúng ta
they|pron|họ
me|pron|tôi (tân ngữ)
him|pron|anh ấy (tân ngữ)
her|pron|cô ấy (tân ngữ); của cô ấy
us|pron|chúng tôi (tân ngữ)
them|pron|họ (tân ngữ)
my|det|của tôi
your|det|của bạn
his|det|của anh ấy
its|det|của nó
our|det|của chúng tôi
their|det|của họ
be|verb|là, thì, ở
am|verb|là (đi với I)
is|verb|là (đi với he/she/it)
are|verb|là (đi với you/we/they)
was|verb|đã là (quá khứ, I/he/she/it)
were|verb|đã là (quá khứ, you/we/they)
not|adv|không
a|det|một (trước phụ âm)
an|det|một (trước nguyên âm)
the|det|cái, con, người (đã xác định)
this|det|này, cái này
that|det|kia, cái kia
these|det|những cái này
those|det|những cái kia
and|conj|và
but|conj|nhưng
or|conj|hoặc
because|conj|bởi vì
so|conj|vì vậy
in|prep|trong, ở
on|prep|trên, vào (ngày)
at|prep|ở, tại, lúc
from|prep|từ
to|prep|đến, tới
with|prep|với
for|prep|cho, trong (khoảng thời gian)
of|prep|của
next to|prep|bên cạnh
under|prep|bên dưới
what|pron|cái gì
where|adv|ở đâu
who|pron|ai
when|adv|khi nào
how|adv|như thế nào
how old|phrase|bao nhiêu tuổi
yes|adv|vâng, có
no|adv|không
very|adv|rất
too|adv|cũng; quá
here|adv|ở đây
there|adv|ở đó
can|verb|có thể
do|verb|làm; trợ động từ
does|verb|trợ động từ (he/she/it)
have|verb|có
has|verb|có (he/she/it)""",
"T01": """hello|interj|xin chào
hi|interj|chào
goodbye|interj|tạm biệt
bye|interj|chào nhé, tạm biệt
please|adv|làm ơn, vui lòng
thank you|phrase|cảm ơn
thanks|interj|cảm ơn
sorry|adj|xin lỗi
excuse me|phrase|xin lỗi (khi gọi ai đó)
nice to meet you|phrase|rất vui được gặp bạn
name|noun|tên
first name|noun|tên (gọi)
last name|noun|họ
age|noun|tuổi
year|noun|năm
old|adj|già; (… tuổi)
young|adj|trẻ
country|noun|đất nước
city|noun|thành phố
town|noun|thị trấn
village|noun|làng
live|verb|sống
come|verb|đến
friend|noun|bạn bè
man|noun|người đàn ông
woman|noun|người phụ nữ
people|noun|người (số nhiều)
person|noun|người
Vietnamese|adj|người Việt; tiếng Việt
English|noun|tiếng Anh
language|noun|ngôn ngữ
speak|verb|nói (một ngôn ngữ)
learn|verb|học
married|adj|đã kết hôn
single|adj|độc thân
phone number|noun|số điện thoại
email|noun|thư điện tử
address|noun|địa chỉ
happy|adj|vui
fine|adj|khỏe, ổn
good|adj|tốt
morning|noun|buổi sáng
afternoon|noun|buổi chiều
evening|noun|buổi tối
Mr|noun|ông (trước họ)
Ms|noun|bà, cô (trước họ)""",
"T02": """family|noun|gia đình
mother|noun|mẹ
father|noun|bố
parents|noun|bố mẹ
son|noun|con trai
daughter|noun|con gái
child|noun|đứa trẻ, con
children|noun|những đứa trẻ, các con
brother|noun|anh trai, em trai
sister|noun|chị gái, em gái
husband|noun|chồng
wife|noun|vợ
grandmother|noun|bà
grandfather|noun|ông
baby|noun|em bé
boy|noun|cậu bé
girl|noun|cô bé
love|verb|yêu
big|adj|to, lớn
small|adj|nhỏ
tall|adj|cao
short|adj|thấp; ngắn
kind|adj|tốt bụng
beautiful|adj|đẹp
house|noun|ngôi nhà
home|noun|nhà (nơi mình sống)
dog|noun|con chó
cat|noun|con mèo""",
"T03": """job|noun|công việc
work|verb|làm việc
work|noun|công việc, chỗ làm
company|noun|công ty
office|noun|văn phòng
boss|noun|sếp
manager|noun|quản lý
colleague|noun|đồng nghiệp
team|noun|nhóm
teacher|noun|giáo viên
student|noun|học sinh, sinh viên
doctor|noun|bác sĩ
nurse|noun|y tá
engineer|noun|kỹ sư
driver|noun|tài xế
farmer|noun|nông dân
worker|noun|công nhân
accountant|noun|kế toán
salesperson|noun|nhân viên bán hàng
designer|noun|nhà thiết kế
developer|noun|lập trình viên
cook|noun|đầu bếp
police officer|noun|cảnh sát
shop|noun|cửa hàng
factory|noun|nhà máy
hospital|noun|bệnh viện
school|noun|trường học
bank|noun|ngân hàng
restaurant|noun|nhà hàng
hotel|noun|khách sạn
computer|noun|máy tính
phone|noun|điện thoại
meeting|noun|cuộc họp
busy|adj|bận
new|adj|mới
customer|noun|khách hàng
help|verb|giúp đỡ
make|verb|làm, tạo ra
sell|verb|bán
write|verb|viết
read|verb|đọc""",
"T04": """one|num|một
two|num|hai
three|num|ba
four|num|bốn
five|num|năm
six|num|sáu
seven|num|bảy
eight|num|tám
nine|num|chín
ten|num|mười
eleven|num|mười một
twelve|num|mười hai
twenty|num|hai mươi
thirty|num|ba mươi
hundred|num|trăm
thousand|num|nghìn
time|noun|thời gian; giờ
o'clock|adv|giờ đúng
hour|noun|giờ (khoảng thời gian)
minute|noun|phút
day|noun|ngày
week|noun|tuần
month|noun|tháng
today|adv|hôm nay
tomorrow|adv|ngày mai
yesterday|adv|hôm qua
now|adv|bây giờ
Monday|noun|thứ Hai
Tuesday|noun|thứ Ba
Wednesday|noun|thứ Tư
Thursday|noun|thứ Năm
Friday|noun|thứ Sáu
Saturday|noun|thứ Bảy
Sunday|noun|Chủ nhật
weekend|noun|cuối tuần
birthday|noun|sinh nhật
first|num|thứ nhất""",
"T05": """get up|verb|thức dậy
wake up|verb|tỉnh giấc
go|verb|đi
go to bed|phrase|đi ngủ
sleep|verb|ngủ
eat|verb|ăn
drink|verb|uống
breakfast|noun|bữa sáng
lunch|noun|bữa trưa
dinner|noun|bữa tối
coffee|noun|cà phê
tea|noun|trà
water|noun|nước
rice|noun|cơm, gạo
take a shower|phrase|tắm (vòi sen)
brush teeth|phrase|đánh răng
start|verb|bắt đầu
finish|verb|kết thúc, làm xong
watch|verb|xem
TV|noun|ti vi
listen|verb|nghe
music|noun|âm nhạc
cook|verb|nấu ăn
clean|verb|dọn dẹp
walk|verb|đi bộ
drive|verb|lái xe
motorbike|noun|xe máy
bus|noun|xe buýt
car|noun|ô tô
early|adj|sớm
late|adj|muộn
every day|phrase|mỗi ngày
always|adv|luôn luôn
usually|adv|thường thường
often|adv|thường
sometimes|adv|thỉnh thoảng
never|adv|không bao giờ
then|adv|sau đó
after|prep|sau khi
before|prep|trước khi""",
}

root = pathlib.Path(__file__).resolve().parent.parent
out = root / "data" / "curriculum" / "vocab_items.csv"
rows, seen, n = [], set(), 0
for topic, block in DATA.items():
    for line in block.strip().splitlines():
        word, pos, meaning = [x.strip() for x in line.split("|")]
        key = (word.lower(), pos)
        if key in seen:
            sys.exit(f"Trùng: {word} ({pos})")
        seen.add(key)
        n += 1
        rows.append([f"V{n:04d}", word, pos, meaning, "A1", topic, SRC])

with out.open("w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["id", "word", "pos", "meaning_vi", "level", "topic_id", "source"])
    w.writerows(rows)
print(f"Đã ghi {len(rows)} từ → {out.relative_to(root)}")
