# בס"ד
# Node.js בחירת גרסת 
FROM node:18

# יצירת תיקיית עבודה בתוך הקונטיינר
WORKDIR /usr/src/app

# העתקת קבצי ניהול החבילות
COPY package*.json ./

# התקנת התלויות
RUN npm install

# (prisma ו-src כולל תיקיית) העתקת כל שאר קבצי הפרויקט 
COPY . .

# הגדרה לעקיפת שגיאת תעודת אבטחה בגלל הסינון (קריטי לסביבת נטפרי)
ENV NODE_TLS_REJECT_UNAUTHORIZED=0

#Prisma Client בתוך הקונטיינר יצירת 
RUN npx prisma generate

#(docker-composeנשאיר אותה דינמית ב) הפקודה שתריץ את האפליקציה 
CMD [ "node", "src/main.js" ]