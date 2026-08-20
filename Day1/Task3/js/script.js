//  Factory Pattern

function createUser({name, email, role="viewer", createdAt=Date.now()}) {
    if(!name || typeof name !== "string") {
        throw new Error("Name is required");
    }
    
    if(!email || typeof email !== "string") {
        throw new Error("Invalid Email");
    }

    const validRoles = ["viewer", "admin", "editor"];

    if(!validRoles.includes(role)) {
        throw new Error("Invalid role");
    }

    const user = {
        id: crypto.randomUUID(), name, email, role, createdAt
    };

    return Object.freeze(user);
}


const user1 = createUser({name: "Jorge", email: "jorgeben@gmail.com", role: "editor"});
console.log(user1.role);


// Builder Pattern

class QueryBuilder {
    constructor() {
        this.table = null;
        this.condition = null;
        this.fields = ["*"];
        this.limitValue = null;
    }

    from(table) {
        this.table = table;
        return this;
    }

    where(condition) {
        this.condition = condition;
        return this;
    }

    select(fields) {
        this.fields = fields;
        return this;
    }

    limit(n) {
        this.limitValue = n;
        return this;
    }

    build() {
        let query = `SELECT ${this.fields.join(", ")} FROM ${this.table}`;

        if(this.condition) {
            query += ` WHERE ${this.condition}`;
        }

        if(this.limitValue !== null) {
            query += ` LIMIT ${this.limitValue}`;
        }
        return query;
    }
}

const query = new QueryBuilder().from("users").select(["name", "email"]).limit(5).build()

console.log(query);


// Factory (notification)

function createNotification({type="info", message, duration=3000, dismissible = true}) {
    if(!message) {
        throw new Error("Message is required");
    }

    return{type, message, duration, dismissible, 
        show() {
            console.log(`[${type}] ${message}`);
        }
    };
}

const notification = createNotification({message: `Hello ${user1.name}`});
console.log(notification.type);
notification.show();