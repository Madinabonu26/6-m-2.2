    function buySet(setName) {
      let narx;


      switch (setName) {
        case "Qiyqiriq set": narx = 45000; break;
        case "Snek set": narx = 79000; break;
        case "Klassik set": narx = 34000; break;
        case "Burger set": narx = 55000; break;
        case "Mini set": narx = 29000; break;
        case "Maxi set": narx = 99000; break;
        case "Family set": narx = 150000; break;
        case "Cheese set": narx = 65000; break;
        case "Double set": narx = 120000; break;
        case "Premium set": narx = 200000; break;
        case "Student set": narx = 25000; break;
        case "Mix set": narx = 85000; break;
        default:
          alert("❌ Bunday set mavjud emas!");
          return;
      }

      let son = prompt(setName + " dan nechta zakaz qilmoqchisiz?");


      let umumiy = narx * son;

      alert(
        "📦 Sizning zakazingiz:\n" +
        "Set: " + setName +
        "\nNechta: " + son +
        "\nUmumiy narx: " + umumiy.toLocaleString() + " so'm"
      );
    }


