# 🍽️ CraveHub - Modern Food Delivery Platform

A beautiful, responsive food delivery website built with HTML, CSS, and JavaScript. CraveHub offers a seamless ordering experience with modern UI/UX design, comprehensive cart management, and multiple payment options.

![CraveHub Banner](https://img.shields.io/badge/CraveHub-Food%20Delivery-orange?style=for-the-badge&logo=delivery)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

### 🏠 **Homepage**
- **Hero Section** with video background and animated content
- **Restaurant Showcase** with category filtering (Pizza, Burger, Chicken, Cake)
- **Interactive Restaurant Cards** with menu preview
- **Modern Navigation** with search and location functionality
- **Responsive Design** optimized for all devices

### 🛒 **Shopping Cart System**
- **Real-time Cart Updates** with quantity controls
- **Cart Persistence** using localStorage
- **Cart Badge** showing total items and amount
- **Cart Dropdown** with quick item management
- **Clear Cart** functionality

### 📍 **Order Management**
- **Complete Order Flow** from cart to payment
- **Address Management** with form validation
- **Order Summary** with item details
- **Delivery Address** saving and reuse
- **No Login Required** for placing orders

### 💳 **Payment System**
- **Multiple Payment Options**:
  - UPI (Google Pay, PhonePe, Amazon Pay)
  - Credit/Debit Cards
  - Net Banking
  - Wallet Pay
  - Cash on Delivery (COD)
- **Payment Validation** with real-time feedback
- **Order Confirmation** with unique order numbers
- **Success Modal** with order details

### 🎨 **UI/UX Features**
- **Modern Design** with gradient backgrounds and animations
- **Responsive Layout** for mobile, tablet, and desktop
- **Smooth Animations** and hover effects
- **Interactive Elements** with visual feedback
- **Loading States** and success messages

## 🚀 Live Demo

[View Live Demo](https://your-demo-link.com)

## 📱 Screenshots

### Homepage
![Homepage](screenshots/homepage.png)

### Restaurant Menu
![Menu](screenshots/menu.png)

### Shopping Cart
![Cart](screenshots/cart.png)

### Payment Page
![Payment](screenshots/payment.png)

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with Flexbox and Grid
- **Animations**: CSS3 Animations and Transitions
- **Storage**: LocalStorage for cart and user data
- **Icons**: Emoji icons and custom SVG
- **Fonts**: Google Fonts (Poppins)

## 📁 Project Structure

```
CraveHub/
├── index.html              # Homepage
├── menu.html               # Main menu page
├── cart.html               # Shopping cart
├── payment.html            # Payment gateway
├── about.html              # About page
├── style.css               # Main stylesheet
├── script.js               # JavaScript functionality
├── pizzahut-menu.html      # Pizza Hut menu
├── lapinoz-menu.html       # La Pino'z menu
├── kfc-menu.html           # KFC menu
├── burgerking-menu.html    # Burger King menu
├── mcdonalds-menu.html     # McDonald's menu
├── logo (2).png           # Project logo
└── README.md              # Project documentation
```

## 🎯 Key Features Breakdown

### 1. **Restaurant Management**
- Multiple restaurant pages with dedicated menus
- Category-based filtering system
- Interactive menu items with add-to-cart functionality
- Restaurant-specific branding and styling

### 2. **Cart System**
- Add/remove items with quantity controls
- Real-time price calculation
- Cart persistence across browser sessions
- Visual cart indicators and badges

### 3. **Order Processing**
- Complete address collection with validation
- Order summary with itemized billing
- Multiple payment method support
- Order confirmation with tracking details

### 4. **User Experience**
- Intuitive navigation and user flow
- Responsive design for all screen sizes
- Loading states and success feedback
- Error handling and validation

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/cravehub.git
   cd cravehub
   ```

2. **Open the project**
   - Simply open `index.html` in your web browser
   - Or use a local server for development:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve .
     
     # Using PHP
     php -S localhost:8000
     ```

3. **Start exploring**
   - Navigate to the homepage
   - Browse restaurants and add items to cart
   - Complete the order flow

## 📋 Usage Guide

### Adding Items to Cart
1. Visit any restaurant page
2. Click "View Menu" on restaurant cards
3. Click "Add to Cart" on desired items
4. Adjust quantities using +/- buttons

### Placing an Order
1. Go to Cart page (`cart.html`)
2. Review items and adjust quantities
3. Fill in delivery address
4. Click "Proceed to Payment"
5. Choose payment method and complete order

### Payment Options
- **UPI**: Select app and enter UPI ID
- **Card**: Enter card details with validation
- **COD**: Pay cash on delivery
- **Wallet/Net Banking**: Quick payment options

## 🎨 Customization

### Styling
- Modify `style.css` for design changes
- Update color variables in CSS root
- Customize animations and transitions

### Content
- Edit HTML files for content updates
- Add new restaurants in menu pages
- Update payment methods in payment.html

### Functionality
- Extend JavaScript in `script.js`
- Add new features to cart system
- Implement additional payment gateways

## 🔧 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📈 Performance Features

- **Optimized Images** with proper sizing
- **Minimal Dependencies** for fast loading
- **Efficient CSS** with modern layout techniques
- **Local Storage** for offline cart functionality
- **Responsive Images** for different screen sizes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Icons**: Emoji icons and custom designs
- **Fonts**: Google Fonts (Poppins)
- **Inspiration**: Modern food delivery platforms
- **Testing**: Cross-browser compatibility testing

## 📞 Support

If you have any questions or need support:

- 📧 Email: support@cravehub.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/cravehub/issues)
- 📖 Documentation: [Wiki](https://github.com/yourusername/cravehub/wiki)

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=yourusername/cravehub&type=Date)](https://star-history.com/#yourusername/cravehub&Date)

---

<div align="center">

**Made with ❤️ by [Your Name]**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/yourusername)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/yourusername)
[![Twitter](https://img.shields.io/badge/Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://twitter.com/yourusername)

</div>
