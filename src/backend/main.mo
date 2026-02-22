import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  type Category = {
    #FloweringPlants;
    #FruitPlants;
    #IndoorShowPlants;
    #PotsFertilizers;
  };

  type Product = {
    id : Nat;
    name : Text;
    category : Category;
    price : Nat;
    stock : Nat;
    description : Text;
    careTips : Text;
    sunlight : Text;
    water : Text;
  };

  type CartItem = {
    product : Product;
    quantity : Nat;
  };

  type Order = {
    id : Nat;
    customerName : Text;
    mobile : Text;
    address : Text;
    landmark : Text;
    pin : Text;
    items : [CartItem];
    total : Nat;
    status : Text;
    paymentMethod : Text;
  };

  let products = Map.empty<Nat, Product>();
  let orders = Map.empty<Nat, Order>();
  let carts = Map.empty<Principal, List.List<CartItem>>();
  var nextProductId = 1;
  var nextOrderId = 1;

  // Initialize products with examples
  public shared ({ caller }) func initializeProducts() : async () {
    // Flowering Plants
    addProduct("Rose", #FloweringPlants, 150, 50, "Beautiful flowering plant", "Water regularly", "Partial sun", "Keep soil moist");
    addProduct("Marigold", #FloweringPlants, 100, 60, "Vibrant yellow flowers", "Water moderately", "Full sun", "Well-drained soil");

    // Fruit Plants
    addProduct("Mango", #FruitPlants, 500, 30, "Mango fruit plant", "Water frequently", "Full sun", "Deep root watering");
    addProduct("Lemon", #FruitPlants, 350, 40, "Lemon fruit plant", "Water regularly", "Full sun", "Moist soil");
    addProduct("Guava", #FruitPlants, 400, 35, "Guava fruit plant", "Water moderately", "Full sun", "Well-drained soil");

    // Indoor/Show Plants
    addProduct("Money Plant", #IndoorShowPlants, 200, 45, "Popular indoor plant", "Water moderately", "Indirect sun", "Moist soil");
    addProduct("Snake Plant", #IndoorShowPlants, 250, 50, "Low maintenance indoor plant", "Water sparingly", "Low to bright light", "Well-drained soil");

    // Pots & Fertilizers
    addProduct("Soil", #PotsFertilizers, 50, 200, "Quality planting soil", "N/A", "N/A", "N/A");
    addProduct("Organic Manure", #PotsFertilizers, 100, 150, "Organic plant fertilizer", "N/A", "N/A", "N/A");
    addProduct("Plastic Pot", #PotsFertilizers, 30, 100, "Durable plastic pot", "N/A", "N/A", "N/A");
    addProduct("Clay Pot", #PotsFertilizers, 40, 80, "Eco-friendly clay pot", "N/A", "N/A", "N/A");
  };

  func addProduct(name : Text, category : Category, price : Nat, stock : Nat, description : Text, careTips : Text, sunlight : Text, water : Text) {
    let product : Product = {
      id = nextProductId;
      name;
      category;
      price;
      stock;
      description;
      careTips;
      sunlight;
      water;
    };
    products.add(nextProductId, product);
    nextProductId += 1;
  };

  public query ({ caller }) func searchProducts(searchTerm : Text) : async [Product] {
    products.values().toArray().filter(
      func(p) {
        p.name.contains(#text searchTerm);
      }
    );
  };

  public query ({ caller }) func getProductsByCategory(category : Category) : async [Product] {
    products.values().toArray().filter(
      func(p) {
        p.category == category;
      }
    );
  };

  public shared ({ caller }) func addToCart(productId : Nat, quantity : Nat) : async () {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        let cartItem : CartItem = {
          product;
          quantity;
        };
        let currentCart = switch (carts.get(caller)) {
          case (null) { List.empty<CartItem>() };
          case (?cart) { cart };
        };
        currentCart.add(cartItem);
        carts.add(caller, currentCart);
      };
    };
  };

  public query ({ caller }) func viewCart() : async [CartItem] {
    switch (carts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart.toArray() };
    };
  };

  public shared ({ caller }) func placeOrder(customerName : Text, mobile : Text, address : Text, landmark : Text, pin : Text, paymentMethod : Text) : async Nat {
    let cart = switch (carts.get(caller)) {
      case (null) { Runtime.trap("Cart is empty") };
      case (?cart) { cart };
    };

    let total = cart.toArray().foldLeft(0, func(acc, item) { acc + (item.product.price * item.quantity) });

    let order : Order = {
      id = nextOrderId;
      customerName;
      mobile;
      address;
      landmark;
      pin;
      items = cart.toArray();
      total;
      status = "Processing";
      paymentMethod;
    };

    orders.add(nextOrderId, order);
    carts.remove(caller);

    let currentOrderId = nextOrderId;
    nextOrderId += 1;
    currentOrderId;
  };

  public query ({ caller }) func trackOrder(orderId : Nat) : async Text {
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) { order.status };
    };
  };

  public query ({ caller }) func getPlantCareTips(productId : Nat) : async Text {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        "Care Tips: " # product.careTips # "\nSunlight: " # product.sunlight # "\nWater: " # product.water;
      };
    };
  };
};
