from datetime import datetime

now = datetime.now()

karta_raqami = 9987100419147323
karta_foydalanuvchisi = "G'aybullayev Muhammad yusuf"
karta = ["uzcard", "humo", "mastercard", "visa"] 
parol = 3009
karta_yaroqlilik_muddati = "09/27"
karta_balansi = 1000000

# card_num = int(input("Karta raqamini kiriting: ").replace(" ", "")) 
# card_name = input("Karta turini kiriting (UzCard, HUMO, MasterCard, VISA): ").lower()
# card_password = int(input("Karta parolini kiriting: "))
# card_expiration_date = input("Kartani yaroqlilik muddatini kiriting: ")

services = """
1. Pul yechish
2. Balansni to'ldirish
"""


attempts = 2
actions = 0 
while True:
    print("Bankamat tizimiga Hush kelibsiz :)")
    print(f"Bankamat funksiyalari:\n{services}")
    card_service = input("Xizmat turini tanlang: ")
    if card_service == "1":
        card__password = int(input("Karta parolingizni kiritng:"))
        if card__password == parol:
            amount = int(input("Qancha pul yechmoqchisiz?: "))
            if amount > karta_balansi:
                print(f"Sizda yetarlicha mablag' yo'q! Sizning balnsingiz: {karta_balansi} so'm")
            else:
                summa = karta_balansi-amount
                print(f"{amount} so'm sizning balansingizdan yechib olindi")
                print(f"Sizning balansingiz {summa} so'm")
                print("Checkni qabul qilib olishingiz mumkin")
                print(f"Karta raqami: {karta_raqami}\n"
                      f"Karta egasi: {karta_foydalanuvchisi}\n"
                      f"Pul yevchib olindi: {amount}\n"
                      f"Balans: {karta_balansi-amount}\n"
                      f"Yechib olingan sana va vaqt: {now.strftime('%d.%m.%Y %H:%M:%S')}\n")
        else:
            actions += 1 
            print("Karta paroli xato")
            if actions > attempts:
                print("Siz belgilangan urinishlardan oshib kettingiz iltimos keyinroq urinib ko'ring!")
                break

    if card_service == "2":
        card_chooise = int(input("Qancha pul qo'shmoqchisiz?:"))

