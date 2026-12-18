# Hindi to English Translator

A small web app with an HTML/CSS/JavaScript frontend and a Node.js/Express backend. Hindi text is sent to the OpenAI API from the server and the English translation is returned to the page. The API key is never sent to the browser.

## Requirements

- Node.js 18 or newer
- An OpenAI API key with API access

## Run locally

1. Install the dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env` and add your API key:

   ```env
   OPENAI_API_KEY=your_real_api_key
   OPENAI_MODEL=gpt-4o-mini
   PORT=3000
   ```

   Keep `.env` private; it is excluded from Git.

3. Start the server:

   ```sh
   npm start
   ```

4. Open <http://localhost:3000>.

The model can be changed with `OPENAI_MODEL`. Do not put the API key in frontend files or commit it to source control.
