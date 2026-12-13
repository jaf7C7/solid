import os
import tempfile

import catalogue

# The catalogue always uses shop.db in the current directory, so run in a
# scratch directory to avoid touching (or depending on) a real database.
with tempfile.TemporaryDirectory() as tmp:
    os.chdir(tmp)
    catalogue.setup()
    catalogue.add_product("KETTLE", "Kettle", 2999)
    catalogue.add_product("MUG", "Mug", 650)
    catalogue.add_product("TEAPOT", "Teapot", 18500)
    try:
        catalogue.add_product("FREEBIE", "Sticker", 0)
    except ValueError as e:
        print("error:", e)

    for line in catalogue.apply_price_rise(percent=8, cap_pence=500):
        print(line)
    print()
    for line in catalogue.price_list():
        print(line)
    os.chdir("/")
