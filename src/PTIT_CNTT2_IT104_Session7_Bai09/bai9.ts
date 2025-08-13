class User {
    id: string;
    posts: Post[];
    followers: string[];

    constructor(id: string) {
        this.id = id;
        this.posts = [];
        this.followers = [];
    }

    createPost(post: Post): void {
        this.posts.push(post);
        console.log(`Post created: ${post.content}`);
    }

    comment(postId: string, commentContent: string, allUsers: User[]): void {
        for (const user of allUsers) {
            const post = user.posts.find(p => p.id === postId);
            if (post) {
                post.addComment(`${this.id}: ${commentContent}`);
                return;
            }
        }
        console.log(`Post not found: ${postId}`);
    }

    follow(user: User): void {
        if (!this.followers.includes(user.id)) {
            this.followers.push(user.id);
            console.log(`Followed: ${user.id}`);
        }
    }

    likePost(postId: string, allUsers: User[]): void {
        for (const user of allUsers) {
            const post = user.posts.find(p => p.id === postId);
            if (post) {
                post.addLike(this.id);
                return;
            }
        }
        console.log(`Post not found: ${postId}`);
    }

    viewFeed(allUsers: User[]): void {
        for (const userId of this.followers) {
            const followedUser = allUsers.find(u => u.id === userId);
            if (followedUser) {
                for (const post of followedUser.posts) {
                    console.log(`Post by ${followedUser.id}: ${post.content}`);
                    console.log(`Likes: ${post.likes.length}, Comments: ${post.comments.length}`);
                }
            }
        }
    }
}

class Post {
    id: string;
    likes: string[];
    comments: string[];
    userId: string;
    content: string;

    constructor(id: string, userId: string, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.likes = [];
        this.comments = [];
    }

    addLike(userId: string): void {
        if (!this.likes.includes(userId)) {
            this.likes.push(userId);
            console.log(`Liked: ${userId}`);
        }
    }

    addComment(comment: string): void {
        this.comments.push(comment);
        console.log(`Comment added: ${comment}`);
    }
}

class Comment {
    id: string;
    userId: string;
    content: string;
    replies: string[];

    constructor(id: string, userId: string, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = [];
    }

    addReply(reply: string): void {
        this.replies.push(reply);
        console.log(`Reply added: ${reply}`);
    }
}

const user1 = new User("001");
const user2 = new User("002");

const allUsers = [user1, user2];

const post1 = new Post("p1", "001", "Hello from user1!");
user1.createPost(post1);

user2.follow(user1);
user2.viewFeed(allUsers);

user2.comment("p1", "Nice post!", allUsers);
user2.likePost("p1", allUsers);

user2.viewFeed(allUsers);
