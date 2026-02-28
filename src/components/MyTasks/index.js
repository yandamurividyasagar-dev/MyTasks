import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import TaskItem from '../TaskItem'
import './index.css'

class MyTasks extends Component {
  state = {
    taskInput: '',
    activeTag: '',
    tasksList: [],
  }

  onChangeTask = event => {
    this.setState({taskInput: event.target.value})
  }

  onChangeTag = event => {
    this.setState({activeTag: event.target.value})
  }

  onAddTask = event => {
    event.preventDefault()

    const {taskInput, activeTag} = this.state
    const {tagsList} = this.props

    if (taskInput.trim() === '') return

    const newTask = {
      id: uuidv4(),
      task: taskInput,
      tag: activeTag || tagsList[0].optionId,
    }

    this.setState(prevState => ({
      tasksList: [...prevState.tasksList, newTask],
      taskInput: '',
      activeTag: tagsList[0].optionId,
    }))
  }

  onClickTag = optionId => {
    this.setState(prevState => ({
      activeTag: prevState.activeTag === optionId ? '' : optionId,
    }))
  }

  getFilteredTasks = () => {
    const {tasksList, activeTag} = this.state
    if (activeTag === '') return tasksList
    return tasksList.filter(each => each.tag === activeTag)
  }

  render() {
    const {tagsList} = this.props
    const {taskInput, activeTag} = this.state
    const filteredTasks = this.getFilteredTasks()

    return (
      <div className="app-container">
        <div className="form-section">
          <h1>Create a task!</h1>

          <form onSubmit={this.onAddTask}>
            <label htmlFor="task">Task</label>
            <input
              id="task"
              type="text"
              value={taskInput}
              onChange={this.onChangeTask}
              placeholder="Enter the task here"
            />

            <label htmlFor="tag">Tags</label>
            <select
              id="tag"
              value={activeTag || tagsList[0].optionId}
              onChange={this.onChangeTag}
            >
              {tagsList.map(tag => (
                <option key={tag.optionId} value={tag.optionId}>
                  {tag.displayText}
                </option>
              ))}
            </select>

            <button type="submit">Add Task</button>
          </form>
        </div>

        <div className="tasks-section">
          <h1>Tags</h1>

          <ul className="tags-list">
            {tagsList.map(tag => {
              const isActive = activeTag === tag.optionId
              return (
                <li key={tag.optionId}>
                  <button
                    type="button"
                    className={isActive ? 'active-tag' : 'tag-btn'}
                    onClick={() => this.onClickTag(tag.optionId)}
                  >
                    {tag.displayText}
                  </button>
                </li>
              )
            })}
          </ul>

          <h1>Tasks</h1>

          {filteredTasks.length === 0 ? (
            <p className="no-tasks">No Tasks Added Yet</p>
          ) : (
            <ul className="tasks-list">
              {filteredTasks.map(task => (
                <TaskItem key={task.id} taskDetails={task} />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default MyTasks
