import * as dotenv from 'dotenv'

if (process.env.CI !== 'true') {
    dotenv.config({path: 'env/prod.env'})
    console.log('Running in local environment')
} else {
    console.log('Running in CI environment')
}
const requiredVars =['URL', 'TEST_USERNAME', 'PASSWORD']

    requiredVars.forEach(requiredVar => (varName)=>{
        if (!process.env[varName]) {
            throw new Error(`Missing required variable: ${varName}`)
        }
    })

export const SERVICE_URL: string = process.env.URL!
export const USERNAME: string = process.env.TEST_USERNAME!
export const PASSWORD: string = process.env.TEST_PASSWORD!