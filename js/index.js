// $(document).ready(function() {
//   $('#add-to-cart').click(function() {
//     const productId = $(this).data('product-id');
//     $.ajax({
//       type: 'POST',
//       url: 'add-to-cart.php',
//       data: { product_id: productId },
//       success: function(response) {
//         console.log('Product added to cart!');
//       }
//     });
//   });
// });



// add-to-cart.php

// <?php
// Database connection (assuming MySQL)
// $servername = "localhost";
// $username = "your_username";
// $password = "your_password";
// $dbname = "your_database";

// $conn = new mysqli($servername, $username, $password, $dbname);

// if ($conn->connect_error) {
//   die("Connection failed: " . $conn->connect_error);
// }

// if (isset($_POST['product_id'])) {
//   $productId = $_POST['product_id'];
//   $userId = 1; // Assuming user is logged in and has ID 1

  // Check if product is already in cart
//   $sql = "SELECT * FROM cart WHERE product_id = ? AND user_id = ?";
//   $stmt = $conn->prepare($sql);
//   $stmt->bind_param("ii", $productId, $userId);
//   $stmt->execute();
//   $result = $stmt->get_result();

//   if ($result->num_rows > 0) {
    // Product is already in cart, update quantity
//     $sql = "UPDATE cart SET quantity = quantity + 1 WHERE product_id = ? AND user_id = ?";
//     $stmt = $conn->prepare($sql);
//     $stmt->bind_param("ii", $productId, $userId);
//     $stmt->execute();
//   } else {
    // Add product to cart
//     $sql = "INSERT INTO cart (product_id, user_id, quantity) VALUES (?, ?, 1)";
//     $stmt = $conn->prepare($sql);
//     $stmt->bind_param("ii", $productId, $userId);
//     $stmt->execute();
//   }

//   echo "Product added to cart!";
// }
// ?>


// Database schema (MySQL)

// CREATE TABLE cart (
//   id INT AUTO_INCREMENT PRIMARY KEY,
//   product_id INT,
//   user_id INT,
//   quantity INT
// );
