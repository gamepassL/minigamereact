import { useState } from 'react'
import './App.css'

const FIELD = 400
const SIZE = 20
const STEP = 20
const MAX = FIELD - SIZE

const clamp = (value) => Math.min(MAX, Math.max(0, value))

export default function App() {
	const [pos, setPos] = useState({ x: 0, y: 0 })

	const move = (dx, dy) =>
		setPos((p) => ({ x: clamp(p.x + dx), y: clamp(p.y + dy) }))

	return (
		<div className="game">
			<div className="playground">
				<div className="player" style={{ left: pos.x, top: pos.y }} />
			</div>

			<div className="controls">
				<button className="up" onClick={() => move(0, -STEP)}>top</button>
				<button className="left" onClick={() => move(-STEP, 0)}>left</button>
				<button className="right" onClick={() => move(STEP, 0)}>right</button>
				<button className="down" onClick={() => move(0, STEP)}>bottom</button>
			</div>
		</div>
	)
}
