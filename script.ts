// 1. 定义接口 (Interface) - 相当于 C# 的 DTO/POCO
// 我们告诉 TS，API 返回的数据长什么样
interface UserData {
    results: Array<{
        name: {
            first: string;
            last: string;
        };
        picture: {
            large: string;
        };
    }>;
}

// 2. 获取 DOM 元素
// 注意：getElementById 默认返回 HTMLElement (通用类型)
// 我们需要用 'as' 关键字把它强转为具体的类型 (Type Assertion)，这像 C# 的 (Button)sender
const btn = document.getElementById("theme-btn") as HTMLButtonElement;
const avatarImg = document.getElementById("my-avatar") as HTMLImageElement;
const nameText = document.getElementById("my-name") as HTMLHeadingElement;
const body = document.body;

// 3. 黑夜模式逻辑
// TS 会自动推断 isDarkMode 是 boolean，不需要显式写 :boolean
let isDarkMode = false;

if (btn) { // 安全检查：确保按钮真的存在
    btn.addEventListener("click", () => {
        body.classList.toggle("dark-mode");
        isDarkMode = !isDarkMode;
    });
}

// 4. 获取数据逻辑
async function getUserData(): Promise<void> { // C# 的 Task 变成了 Promise
    try {
        console.log("正在请求数据...");

        // fetch 返回的是 Response，我们需要告诉它 json() 转换后是什么类型
        const response = await fetch("https://randomuser.me/api/");
        
        // 泛型来了！这里我们断言 json 出来的数据符合 UserData 接口
        const data = await response.json() as UserData;

        // --- 这里的神奇之处 ---
        // 此时你输入 data.results[0]. 之后，VS Code 会自动联想出 name 和 picture！
        // 如果你拼写错误，TS 编译器会立刻划红线报错。
        
        const user = data.results[0]!; // '!' 表示我们确定 results[0] 一定有值，不是 undefined
        console.log(user);
        const fullName = `${user.name.first} ${user.name.last}`;
        const imgSrc = user.picture.large;

        // 更新 UI
        if (avatarImg) avatarImg.src = imgSrc;
        if (nameText) nameText.innerText = fullName;

    } catch (error) {
        console.error("出错了：", error);
    }
}

// 执行
getUserData();