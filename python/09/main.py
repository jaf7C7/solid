from basket import check_basket

basket = [("KETTLE", 1), ("MUG", 12), ("TEAPOT", 2)]
for problem in check_basket(basket) or ["basket OK"]:
    print(problem)
