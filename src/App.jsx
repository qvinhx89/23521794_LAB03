import { useState } from 'react';
import TodoApp from './TodoApp';
import UserProfile from './UserProfile';
import Card from './Card';
import Accordion from './Accordion';
import Panel from './Panel';
import Counter from './Counter';
import Login1 from './Login1';
import Login2 from './Login2';

function App() {
	const [panelActive, setPanelActive] = useState(true);
	const user1 = {
		name: 'Pham Quoc Vinh',
		email: 'paulphh89@gmail.com',
		avatarUrl: 'https://canna-pet.com/wp-content/uploads/2017/07/rottweiler-health-issues-and-problems_canna-pet-1024x678.jpg',
		imageSize: 90,
	};

	const user2 = {
		name: 'Antony',
		email: 'antony@example.com',
		avatarUrl: 'https://static01.nyt.com/athletic/uploads/wp/2025/01/27072441/GettyImages-1420767799-scaled.jpg',
		imageSize: 90,
	};

		return (
			<>
				<header className="site-header">
					<div className="container">
						<div className="site-title">
							<span className="logo" aria-hidden />
							<div>
								<div style={{fontSize:14,opacity:0.85}}>React Exercises</div>
								<strong style={{fontSize:18}}>Frontend Lab03</strong>
							</div>
						</div>
					</div>
				</header>

				<main className="container">
					<section className="hero card">
						<h1>Chào mừng — Hãy thử các component</h1>
						<p style={{marginTop:8, color:'rgba(255,255,255,0.85)'}}>Một số ví dụ component cơ bản: Todo, Card, Panel, Accordion, Login và Counter.</p>
					</section>

					<div className="main-grid">
						<div>
							<TodoApp />

							<hr />

							<Counter />

							<hr />

							<Login1 />

							<hr />

							<Login2 />

							<hr />

							<Accordion />
						</div>

						<aside>
							<Card title="Profile của Pham Quoc Vinh">
								<UserProfile userData={user1} />
							</Card>

							<Card title="Profile của Antony">
								<UserProfile userData={user2} />
							</Card>

							<Panel title="Thông tin" isActive={panelActive} onShow={() => setPanelActive(true)}>
								hihihi, đây là nội dung bí mật bên trong Panel!
							</Panel>
						</aside>
					</div>
				</main>
			</>
		);
}

export default App;
