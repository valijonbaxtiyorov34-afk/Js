# 1-masala
def my_repeat(matn, soni):
    if type(matn) != str:
        return "Faqat string kiriting!"

    natija = ""
    for i in range(soni):
        natija += matn
    return natija


print(my_repeat("salom ", 3))

# 2-masala
n = 10
for i in range(n):
    qator = ""
    for j in range(n):
        if i == 0 or i == n - 1 or j == 0 or j == n - 1 or i + j >= n - 1:
            qator += ". "
        else:
            qator += "  "
    print(qator)

# 3-masala
n = 10
for i in range(n):
    qator = ""
    for j in range(n):
        if i == 0 or i == n - 1 or j == 0 or j == n - 1 or i + j < n - 1:
            qator += ". "
        else:
            qator += "  "
    print(qator)

# 4-masala
nums = [1, 2, 3, 4, 5, 6, 7]
k = 3

k = k % len(nums)
for _ in range(k):
    oxirgi = nums.pop()
    nums.insert(0, oxirgi)

print(nums)

# 5-masala
obj = {
    "name": "Usmon",
    "age": 22,
    "surname": "Aliyev",
    "birthYear": "2000",
    "money": 4000,
    "a": 77
}

yigindi = 0
for qiymat in obj.values():
    if type(qiymat) == int or type(qiymat) == float:
        yigindi += qiymat

print(yigindi)

# 6-masala
def my_split(matn, ajratuvchi=" "):
    natija = []
    soz = ""

    if ajratuvchi == "":
        for harf in matn:
            natija.append(harf)
        return natija

    for harf in matn:
        if harf == ajratuvchi:
            natija.append(soz)
            soz = ""
        else:
            soz += harf

    natija.append(soz)
    return natija


print(my_split("salom dunyo python"))

# 7-masala
def is_power_of_four(n):
    if n <= 0:
        return False
    while n % 4 == 0:
        n = n // 4
    return n == 1

print(is_power_of_four(16))
print(is_power_of_four(5))
print(is_power_of_four(1))

# 8-masala
s = ["h", "e", "l", "l", "o"]

chap = 0
ong = len(s) - 1

while chap < ong:
    s[chap], s[ong] = s[ong], s[chap]
    chap += 1
    ong -= 1

print(s)

# 9-masala
arr = ["salom", "numa", "qani", "qayerda"]
yangi_arr = []

for soz in arr:
    if len(soz) > 0 and soz[0].lower() == "q":
        yangi_arr.append(soz)

print(yangi_arr)
