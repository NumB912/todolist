import express from 'express'
import cors from 'cors'
import routeAuthentication from './route/authentication.route.js';
import routeOTP from './route/otp.route.js';
import routeLabel from './route/label.route.js';
import routePriority from './route/priority.route.js';
import routeProject from './route/project.route.js';
import routeTask from './route/task.route.js';
const app = express();
app.use(cors())
app.use(express.json())

app.use('/api/authentication',routeAuthentication)
app.use('/api/otp',routeOTP)
app.use('/api/label',routeLabel)
app.use('/api/priority',routePriority)
app.use('/api/project',routeProject)
app.use('/api/task',routeTask)

app.get('/', (req, res) => {
  res.json({
    message:"TS OK"
  });
});

process.on('SIGINT',()=>{
  console.log("đóng")
})

app.listen(3000, () => console.log('🚀 Server running: http://localhost:3000'));