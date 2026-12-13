import { app } from "./Src/app.js"
import { connectDatabase } from "./Src/DB/DB_Connection.js"


connectDatabase()
    .then(() => {
        app.listen(process.env.PORT, () => {
            console.log(`server started on port : ${process.env.PORT}`)
        })
    }
    )
    .catch((err) => {
        console.log(`DB Coonnetion Failed : ${err}`)
    })
