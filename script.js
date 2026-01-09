const projectData = {
    title: "Technical Project Management",
    description: "As a project manager, you play an important reole in leading a project through initiation, planning, execution, monitoring, controlling and completion. How? Do you want to manage each and every step of your life?",
    tasks: [
        {
            task_title: "Explore the world of management",
            assets: [
                {
                    asset_id: 1,
                    asset_title: "Technical Project Management",
                    asset_description: "Story of Alignment Scope of Agility Specific Accountable Staggering Approach",
                    asset_content: "https://www.youtube.com/embed/TiMRwri1xJ8",
                    asset_type: "display_asset",
                    asset_content_type: "video"
                },
                {
                    asset_id: 2,
                    asset_title: "Threadbuild",
                    asset_description: "Watch the video and threadbuild, and jot out key threads while watching the video",
                    asset_content: "",
                    asset_type: "input_asset",
                    asset_content_type: "threadbuilder"
                },
                {
                    asset_id: 3,
                    asset_title: "Structure your pointers",
                    asset_description: "Write a 300 - 400 word article from your thread . Publish your understanding and showcase your understanding to the entire world",
                    asset_content: "",
                    asset_type: "input_asset",
                    asset_content_type: "article"
                },
                {
                    asset_id: 4,
                    asset_title: "4SA Method",
                    asset_description: "To Explore more read more",
                    asset_content: "https://dtthon.deepthought.education/sharer?id=01aa3cff-db8e-8d9d-afc0-167171593787",
                    asset_type: "display_asset",
                    asset_content_type: "article"
                }
            ]
        }
    ]
};


const assetContainer = document.getElementById('asset-container');
const projectTitle = document.getElementById('project-title');
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');

function init() {
   
    const currentTask = projectData.tasks[0]; 
    currentTask.assets.forEach(asset => {
        const assetElement = createAssetElement(asset);
        assetContainer.appendChild(assetElement);
    });
}


function createAssetElement(asset) {
    const colDiv = document.createElement('div');
    colDiv.classList.add('asset-container');

   
    const headerHTML = `
        <div class="asset-header">
            <span class="asset-title">${asset.asset_title}</span>
            <span class="info-icon">i</span>
        </div>
        <div class="asset-description-box">
            <p class="desc-text"><span>Description :</span> ${asset.asset_description}</p>
        </div>
    `;

    let contentHTML = '<div class="asset-content">';
    
    if (asset.asset_content_type === "video") {
        contentHTML += `
            <div class="video-wrapper">
                <iframe src="${asset.asset_content}" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
        `;
    } 
    else if (asset.asset_content_type === "threadbuilder") {
        contentHTML += `
            <div class="thread-builder">
                <div class="thread-header">
                    <i class="fa-solid fa-chevron-up"></i> Thread A
                </div>
                <div class="thread-inputs">
                    <div class="thread-input-group">
                        <label>Sub thread 1</label>
                        <textarea placeholder="Enter Text here"></textarea>
                    </div>
                    <div class="thread-input-group">
                        <label>Sub Interpretation 1</label>
                        <textarea placeholder="Enter Text here"></textarea>
                    </div>
                </div>
                <div class="toolbar-row">
                    <i class="fa-solid fa-lightbulb"></i>
                    <i class="fa-solid fa-message"></i>
                    <i class="fa-solid fa-circle-question"></i>
                    <i class="fa-solid fa-flower"></i>
                </div>
                <div class="select-row">
                    <select class="select-box"><option>Select Categ</option></select>
                    <select class="select-box"><option>Select Proces</option></select>
                </div>
                <button class="sub-thread-btn">+ Sub-thread</button>
                <div class="summary-box">
                    <label>Summary for Thread A</label>
                    <textarea placeholder="Enter Text Here"></textarea>
                </div>
            </div>
        `;
    }
    else if (asset.asset_content_type === "article" && asset.asset_type === "input_asset") {
        contentHTML += `
            <div class="structure-builder">
                <label>Title</label>
                <input type="text" placeholder="Project Title">
                
                <label>Content</label>
                <div class="wysiwyg-container">
                    <div class="wysiwyg-header">
                        <span>File</span>
                        <span>Edit</span>
                        <span>View</span>
                        <span>Insert</span>
                        <span>Format</span>
                        <span>Tools</span>
                    </div>
                    <div class="wysiwyg-content">
                        </div>
                </div>
            </div>
        `;
    }
    else if (asset.asset_content_type === "article" && asset.asset_type === "display_asset") {
       
        contentHTML += `
            <div class="foursa-container">
                <div class="accordion-item">
                    <div class="accordion-header">
                        <i class="fa-solid fa-chevron-up"></i> Introduction
                    </div>
                    <div class="accordion-content">
                        The 4SA Method , How to bring a idea into progress ?
                        <a href="#">See More</a>
                    </div>
                </div>
                <div class="accordion-item">
                    <div class="accordion-header">
                        <i class="fa-solid fa-chevron-up"></i> Thread A
                    </div>
                    <div class="accordion-content">
                        How are you going to develop your strategy ? Which method are you going to use to develop a strategy ? What if the project is lengthy?
                        <a href="#">See More</a>
                    </div>
                </div>
                 <div class="accordion-item">
                    <div class="accordion-header">
                        <i class="fa-solid fa-chevron-up"></i> Example 1
                    </div>
                     <div class="accordion-content">
                       You have a concept , How will you put into progress?
                    </div>
                </div>
            </div>
        `;
    }
    
    contentHTML += '</div>'; 

    colDiv.innerHTML = headerHTML + contentHTML;
    return colDiv;
}


sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('closed');
});


init();