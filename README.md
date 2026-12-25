# 🎰 React Lottery Game 🍀

A simple and interactive **Lottery Game built with React.js and Vite**. Generate random lottery tickets containing three digits, calculate their sum, and check whether you win based on the lucky number **15**.

This project was developed to practise React fundamentals, state management, reusable components, props, event handling, and conditional rendering.

## 🚀 Features

- 🎟️ Generate random three-digit lottery tickets.
- 🔢 Automatically calculate the sum of ticket digits.
- 🍀 Lucky number: 15.
- 🏆 Display a winning message when the ticket sum equals 15.
- 😢 Display a losing message when the ticket doesn't match.
- 🔄 Generate a new ticket with a button click.
- 🎨 Interactive and attractive user interface.
- ⚡ Dynamic UI updates using React state.

## 🛠️ Technologies Used

- **React.js** – Building interactive user interfaces.
- **Vite** – Frontend development and build tool.
- **JavaScript (ES6+)** – Application logic.
- **HTML5** – Application structure.
- **CSS3** – Styling and layout.

## 📚 Key React Concepts Practised

### 1. Components
Created reusable components such as `Lottery` and `Ticket` to organize the application.

### 2. useState Hook
Used React's `useState` Hook to manage and update lottery ticket numbers.

```jsx
const [ticket, setTicket] = useState(generateTicket());
```

### 3. Props
Passed ticket data from the parent `Lottery` component to the child `Ticket` component.

```jsx
<Ticket ticket={ticket} />
```

### 4. Event Handling
Used `onClick` to generate a new lottery ticket.

```jsx
const buyTicket = () => {
    setTicket(generateTicket());
};
```

### 5. JavaScript Array Methods
Used `reduce()` to calculate the sum of all ticket digits.

```jsx
const sum = ticket.reduce((total, digit) => total + digit, 0);
```

### 6. Conditional Rendering
Used conditional rendering to display winning and losing messages based on the ticket sum.

```jsx
const isWinning = sum === 15;
```

## 📂 Project Structure

```text
React-Lottery-Game/
│
├── public/
│
├── src/
│   ├── components/
│   │
│   ├── Lottery.jsx
│   ├── Lottery.css
│   ├── Ticket.jsx
│   ├── Ticket.css
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

*Note: Adjust the folder structure above if your actual project uses a different arrangement.*

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/ronyadhikary250905-cloud/React-Lottery-Game.git
```

**2. Navigate to the project folder**

```bash
cd React-Lottery-Game
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open in your browser**

Visit the local URL provided by Vite, usually:

```text
http://localhost:5173/
```

## 🎯 Winning Condition

The game generates three random digits between 0 and 9.

For example:

```text
Ticket: [5, 4, 6]

Sum = 5 + 4 + 6 = 15

Lucky Number = 15

Result: 🏆 Congratulations! You Won!
```

If the sum is not equal to 15, the game displays a losing message.

## 💡 Learning Outcomes

Through this project, I practised:

- Understanding React component architecture.
- Managing component state with `useState`.
- Passing data using props.
- Handling user interactions.
- Working with JavaScript array methods.
- Generating random numbers.
- Implementing conditional rendering.
- Building interactive React applications.

## 🔮 Future Improvements

- Add different ticket sizes.
- Introduce multiple winning conditions.
- Add ticket purchase history.
- Improve animations and user experience.
- Make the application fully responsive.

## 👨‍💻 Author

**Rony Adhikary**

GitHub: [ronyadhikary250905-cloud](https://github.com/ronyadhikary250905-cloud)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Keep Learning | Keep Building | Keep Growing 🚀**
