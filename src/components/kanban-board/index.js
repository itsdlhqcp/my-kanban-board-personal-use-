import React from "react";
import "./index.css"

export default function KanbanBoard(props) { 

	const [tasks, setTasks] = React.useState([
		{ name: '1', stage: 0 },
		{ name: '2', stage: 0 },
	])

	const [stagesNames, setStagesNames] = React.useState(['Backlog', 'To Do', 'Ongoing', 'Done']);
	const [newTaskName, setNewTaskName] = React.useState('');

	// Create task
	const createTask = () => {
		if (newTaskName.trim() === '') {
			return; // Don't create task if input is empty
		}
		
		const newTask = {
			name: newTaskName.trim(),
			stage: 0 // Always start in Backlog (stage 0)
		};
		
		setTasks(prevTasks => [...prevTasks, newTask]);
		setNewTaskName(''); // Clear input after creating task
	};

	// Move task forward
	const moveTaskForward = (taskName) => {
		setTasks(prevTasks => 
			prevTasks.map(task => 
				task.name === taskName && task.stage < 3
					? { ...task, stage: task.stage + 1 }
					: task
			)
		);
	};

	// Move task backward
	const moveTaskBackward = (taskName) => {
		setTasks(prevTasks => 
			prevTasks.map(task => 
				task.name === taskName && task.stage > 0
					? { ...task, stage: task.stage - 1 }
					: task
			)
		);
	};

	// Delete task
	const deleteTask = (taskName) => {
		setTasks(prevTasks => prevTasks.filter(task => task.name !== taskName));
	};

	// Organize tasks by stage
	let stagesTasks = [];
	for (let i = 0; i < stagesNames.length; ++i) {
		stagesTasks.push([]);
	}
	for (let task of tasks) {
		const stageId = task.stage;
		stagesTasks[stageId].push(task);
	}

	return (
		<div className="mt-20 layout-column justify-content-center align-items-center">
			<section className="mt-50 layout-row align-items-center justify-content-center">
				<input 
					id="create-task-input" 
					type="text" 
					className="large" 
					placeholder="New task name" 
					data-testid="create-task-input"
					value={newTaskName}
					onChange={(e) => setNewTaskName(e.target.value)}
				/>
				<button 
					type="submit" 
					className="ml-30" 
					data-testid="create-task-button"
					onClick={createTask}
				>
					Create task
				</button>
			</section>

			<div className="mt-50 layout-row">
				{stagesTasks.map((stageTasks, i) => {
					return (
						<div className="card outlined ml-20 mt-0" key={`${i}`}>
							<div className="card-text">
								<h4>{stagesNames[i]}</h4>
								<ul className="styled mt-50" data-testid={`stage-${i}`}>
									{stageTasks.map((task, index) => {
										const taskId = task.name.split(' ').join('-');
										const isFirstStage = task.stage === 0;
										const isLastStage = task.stage === 3;
										
										return <li className="slide-up-fade-in" key={`${i}${index}`}>
											<div className="li-content layout-row justify-content-between align-items-center">
												<span data-testid={`${taskId}-name`}>{task.name}</span>
												<div className="icons">
													<button 
														className="icon-only x-small mx-2" 
														data-testid={`${taskId}-back`}
														disabled={isFirstStage}
														onClick={() => moveTaskBackward(task.name)}
													>
														<i className="material-icons">arrow_back</i>
													</button>
													<button 
														className="icon-only x-small mx-2" 
														data-testid={`${taskId}-forward`}
														disabled={isLastStage}
														onClick={() => moveTaskForward(task.name)}
													>
														<i className="material-icons">arrow_forward</i>
													</button>
													<button 
														className="icon-only danger x-small mx-2" 
														data-testid={`${taskId}-delete`}
														onClick={() => deleteTask(task.name)}
													>
														<i className="material-icons">delete</i>
													</button>
												</div>
											</div>
										</li>
									})}
								</ul>
							</div>
						</div>
					)
				})}
			</div>
		</div>
	)
}