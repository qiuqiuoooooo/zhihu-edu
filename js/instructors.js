// 讲师页面JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // 搜索功能
    const instructorSearch = document.getElementById('instructorSearch');
    const expertiseFilter = document.getElementById('expertiseFilter');
    const instructorCards = document.querySelectorAll('.instructor-card');
    const featuredInstructors = document.querySelectorAll('.featured-instructor');
    
    // 模态框
    const instructorModal = document.getElementById('instructorModal');
    const closeModal = document.querySelector('.close-modal');
    
    // 按钮和交互元素
    const followButtons = document.querySelectorAll('.follow-btn');
    const viewProfileButtons = document.querySelectorAll('.view-profile-btn');
    const viewCoursesButtons = document.querySelectorAll('.view-courses-btn');
    const becomeInstructorBtn = document.querySelector('.become-instructor-btn');
    const loadMoreBtn = document.querySelector('.load-more-btn');
    
    // 讲师数据
    const instructorsData = {
        '郭杉': {
            title: 'AI应用专家',
            company: '前百度AI架构师',
            bio: '专注于企业AI应用落地，拥有15年人工智能研发经验，曾主导多个大型AI项目，在自然语言处理、机器学习和深度学习领域有深厚造诣。擅长将复杂的AI技术转化为企业可落地的解决方案，帮助多家传统企业实现数字化转型。',
            courses: [
                { title: '豆包AI企业应用实战课 2026版', students: '45,678', price: '¥119.9' },
                { title: '大语言模型应用开发实战', students: '23,456', price: '¥199.9' },
                { title: 'AI产品商业化策略', students: '18,234', price: '¥299.9' }
            ],
            courseCount: 12,
            studentCount: '45,678',
            rating: 4.9
        },
        '杨一宸': {
            title: 'AI产品经理',
            company: '字节跳动产品专家',
            bio: '资深AI产品经理，专注于AI产品设计与商业化，曾负责多款千万用户级AI产品。在AI产品设计、用户体验优化和商业模式创新方面有丰富经验，致力于推动AI技术在各行业的应用。',
            courses: [
                { title: '四步通关，转型AI产品经理', students: '32,456', price: '¥199.9' },
                { title: 'AI产品设计思维', students: '15,678', price: '¥149.9' },
                { title: '智能产品商业化实践', students: '12,345', price: '¥249.9' }
            ],
            courseCount: 8,
            studentCount: '32,456',
            rating: 4.8
        },
        '乌素': {
            title: '新媒体营销专家',
            company: '小红书商业化负责人',
            bio: '小红书商业化负责人，深耕新媒体营销领域8年，擅长内容营销、品牌增长和社交电商。曾帮助数百个品牌在小红书平台实现从0到1的突破，在内容策略和用户运营方面有独到见解。',
            courses: [
                { title: '从零起步打造小红书：小红书冷启动SOP', students: '28,900', price: '¥119.9' },
                { title: '内容营销实战技巧', students: '18,456', price: '¥159.9' },
                { title: '品牌增长策略', students: '12,234', price: '¥199.9' }
            ],
            courseCount: 15,
            studentCount: '28,900',
            rating: 4.9
        },
        '徐尧': {
            title: '商业分析专家',
            company: '美团商业分析总监',
            bio: '美团商业分析总监，10年数据分析与商业分析经验，擅长数据驱动决策和增长策略制定。曾在多家互联网公司负责数据体系建设，帮助企业建立完善的数据分析能力。',
            courses: [
                { title: '互联网商业分析', students: '35,200', price: '¥799.9' },
                { title: '数据驱动决策', students: '22,456', price: '¥399.9' },
                { title: '增长分析实战', students: '15,678', price: '¥299.9' }
            ],
            courseCount: 9,
            studentCount: '35,200',
            rating: 4.7
        },
        '黄有璨': {
            title: '运营增长专家',
            company: '三节课联合创始人',
            bio: '三节课联合创始人，互联网运营领域资深专家，著有《运营之光》等行业知名书籍。在用户增长、社群运营和内容运营方面有丰富经验，曾帮助多家创业公司实现快速增长。',
            courses: [
                { title: '运营初阶课', students: '56,800', price: '¥199' },
                { title: '用户增长实战', students: '32,456', price: '¥299.9' },
                { title: '社群运营方法论', students: '18,234', price: '¥199.9' }
            ],
            courseCount: 18,
            studentCount: '56,800',
            rating: 4.9
        },
        '崔璀': {
            title: '管理专家',
            company: '知名管理咨询顾问',
            bio: '知名管理咨询顾问，专注于团队管理和领导力发展，曾为世界500强企业提供管理咨询服务。在团队建设、绩效管理和组织发展方面有深厚理论基础和丰富实践经验。',
            courses: [
                { title: '年度管理精进课：细读24本管理经典', students: '22,300', price: '¥365' },
                { title: '领导力发展', students: '15,678', price: '¥299.9' },
                { title: '高效团队建设', students: '12,345', price: '¥199.9' }
            ],
            courseCount: 12,
            studentCount: '22,300',
            rating: 4.6
        },
        '布棉': {
            title: '产品设计专家',
            company: '前腾讯产品设计总监',
            bio: '前腾讯产品设计总监，12年产品设计经验，曾负责多款亿级用户产品的设计工作。在用户体验设计、交互设计和产品设计思维方面有独到见解，致力于推动设计驱动创新。',
            courses: [
                { title: '产品设计系统课程', students: '41,500', price: '¥599.9' },
                { title: '用户体验设计', students: '28,456', price: '¥399.9' },
                { title: '交互设计实战', students: '18,234', price: '¥299.9' }
            ],
            courseCount: 14,
            studentCount: '41,500',
            rating: 4.8
        },
        '王爽': {
            title: 'AI开发专家',
            company: '华为AI实验室技术专家',
            bio: '华为AI实验室技术专家，专注于AI智能体开发和应用，在Coze平台开发方面有丰富经验。擅长将前沿AI技术转化为实用工具，推动AI技术在各行业的应用落地。',
            courses: [
                { title: 'AI认知实战课-Coze智能体应用开发实战', students: '18,700', price: '¥666' },
                { title: '深度学习入门', students: '12,456', price: '¥399.9' },
                { title: 'AI应用开发实战', students: '8,234', price: '¥299.9' }
            ],
            courseCount: 10,
            studentCount: '18,700',
            rating: 4.7
        }
    };

    // 搜索和筛选功能
    function filterInstructors() {
        const searchTerm = instructorSearch.value.toLowerCase().trim();
        const selectedExpertise = expertiseFilter.value;
        
        const allCards = [...instructorCards, ...featuredInstructors];
        
        allCards.forEach(card => {
            const instructorName = card.querySelector('h3').textContent.toLowerCase();
            const instructorTitle = card.querySelector('.instructor-title')?.textContent.toLowerCase() || '';
            const cardExpertise = card.dataset.expertise || '';
            
            const matchesSearch = instructorName.includes(searchTerm) || 
                                 instructorTitle.includes(searchTerm);
            const matchesExpertise = !selectedExpertise || cardExpertise === selectedExpertise;
            
            const shouldShow = matchesSearch && matchesExpertise;
            
            if (shouldShow) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.3s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
        
        updateInstructorCount();
    }

    // 更新讲师计数
    function updateInstructorCount() {
        const visibleCards = [...instructorCards, ...featuredInstructors].filter(card => 
            card.style.display !== 'none'
        ).length;
        
        // 这里可以更新页面上的计数显示
        console.log(`显示 ${visibleCards} 位讲师`);
    }

    // 显示讲师详情模态框
    function showInstructorModal(instructorName) {
        const instructor = instructorsData[instructorName];
        if (!instructor) return;
        
        // 更新模态框内容
        document.getElementById('modalInstructorName').textContent = instructorName;
        document.getElementById('modalInstructorTitle').textContent = instructor.title;
        document.getElementById('modalInstructorCompany').textContent = instructor.company;
        document.getElementById('modalCourseCount').textContent = instructor.courseCount;
        document.getElementById('modalStudentCount').textContent = instructor.studentCount;
        document.getElementById('modalRating').textContent = instructor.rating;
        document.getElementById('modalInstructorBio').textContent = instructor.bio;
        
        // 更新课程列表
        const coursesList = document.getElementById('modalCoursesList');
        coursesList.innerHTML = '';
        
        instructor.courses.forEach(course => {
            const courseItem = document.createElement('div');
            courseItem.className = 'modal-course-item';
            courseItem.innerHTML = `
                <div>
                    <h4>${course.title}</h4>
                    <p><i class="fas fa-users"></i> ${course.students} 学员</p>
                </div>
                <div class="course-price">${course.price}</div>
            `;
            coursesList.appendChild(courseItem);
        });
        
        // 显示模态框
        instructorModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // 关注/取消关注功能
    function toggleFollow(button) {
        const instructorName = button.closest('.instructor-card, .featured-instructor').querySelector('h3').textContent;
        const isFollowing = button.classList.contains('following');
        
        if (isFollowing) {
            button.classList.remove('following');
            button.textContent = '关注';
            showNotification(`已取消关注 ${instructorName}`);
            
            // 从关注列表移除
            const following = JSON.parse(localStorage.getItem('following') || '[]');
            const index = following.indexOf(instructorName);
            if (index > -1) {
                following.splice(index, 1);
                localStorage.setItem('following', JSON.stringify(following));
            }
        } else {
            button.classList.add('following');
            button.textContent = '已关注';
            showNotification(`已关注 ${instructorName}`);
            
            // 添加到关注列表
            const following = JSON.parse(localStorage.getItem('following') || '[]');
            if (!following.includes(instructorName)) {
                following.push(instructorName);
                localStorage.setItem('following', JSON.stringify(following));
            }
        }
    }

    // 查看讲师课程
    function viewInstructorCourses(instructorName) {
        showNotification(`正在查看 ${instructorName} 的课程...`);
        // 这里可以跳转到该讲师的课程页面
        setTimeout(() => {
            window.location.href = `courses.html?instructor=${encodeURIComponent(instructorName)}`;
        }, 1000);
    }

    // 成为讲师
    function becomeInstructor() {
        showModal('instructor-application', '成为讲师申请', `
            <form id="instructorApplicationForm">
                <div class="form-group">
                    <label>姓名</label>
                    <input type="text" name="name" required>
                </div>
                <div class="form-group">
                    <label>手机号</label>
                    <input type="tel" name="phone" required>
                </div>
                <div class="form-group">
                    <label>邮箱</label>
                    <input type="email" name="email" required>
                </div>
                <div class="form-group">
                    <label>专业领域</label>
                    <select name="expertise" required>
                        <option value="">请选择</option>
                        <option value="ai">人工智能/AIGC</option>
                        <option value="pm">产品管理</option>
                        <option value="marketing">数字化营销</option>
                        <option value="data">数据分析</option>
                        <option value="design">设计体验</option>
                        <option value="dev">技术开发</option>
                        <option value="management">企业管理</option>
                        <option value="operation">运营增长</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>个人简介</label>
                    <textarea name="bio" rows="4" placeholder="请简要介绍您的专业背景和教学经验..."></textarea>
                </div>
                <button type="submit" class="btn-primary">提交申请</button>
            </form>
        `);
    }

    // 加载更多讲师
    function loadMoreInstructors() {
        showNotification('正在加载更多讲师...');
        
        // 模拟加载新讲师
        setTimeout(() => {
            const instructorsGrid = document.querySelector('.instructors-grid');
            const newInstructors = [
                {
                    name: '张明',
                    title: '增长黑客',
                    company: '前滴滴增长负责人',
                    expertise: 'operation',
                    courses: 8,
                    students: '15.2K',
                    rating: 4.7
                },
                {
                    name: '李静',
                    title: 'UI/UX设计师',
                    company: '前阿里巴巴设计专家',
                    expertise: 'design',
                    courses: 12,
                    students: '22.8K',
                    rating: 4.8
                }
            ];
            
            newInstructors.forEach((instructor, index) => {
                const card = document.createElement('div');
                card.className = 'instructor-card';
                card.dataset.expertise = instructor.expertise;
                card.innerHTML = `
                    <div class="instructor-avatar">
                        <img src="https://via.placeholder.com/120x120/FDB813/FFFFFF?text=${instructor.name}" alt="${instructor.name}">
                        <div class="online-indicator"></div>
                    </div>
                    <div class="instructor-details">
                        <h3>${instructor.name}</h3>
                        <p class="instructor-title">${instructor.title}</p>
                        <p class="instructor-company">${instructor.company}</p>
                        <div class="expertise-tags">
                            <span class="tag">专业领域</span>
                            <span class="tag">热门讲师</span>
                        </div>
                        <div class="instructor-metrics">
                            <div class="metric">
                                <span class="metric-value">${instructor.courses}</span>
                                <span class="metric-label">课程</span>
                            </div>
                            <div class="metric">
                                <span class="metric-value">${instructor.students}</span>
                                <span class="metric-label">学员</span>
                            </div>
                            <div class="metric">
                                <span class="metric-value">${instructor.rating}</span>
                                <span class="metric-label">评分</span>
                            </div>
                        </div>
                        <div class="instructor-actions">
                            <button class="follow-btn">关注</button>
                            <button class="view-courses-btn">查看课程</button>
                        </div>
                    </div>
                `;
                
                // 添加加载动画
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                instructorsGrid.appendChild(card);
                
                setTimeout(() => {
                    card.style.transition = 'all 0.5s ease-out';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
            
            // 重新绑定事件
            bindNewCardEvents();
            showNotification('成功加载更多讲师！');
        }, 1000);
    }

    // 绑定新卡片事件
    function bindNewCardEvents() {
        const newFollowButtons = document.querySelectorAll('.instructor-card:not(.bound) .follow-btn');
        const newViewCoursesButtons = document.querySelectorAll('.instructor-card:not(.bound) .view-courses-btn');
        const newCards = document.querySelectorAll('.instructor-card:not(.bound)');
        
        newFollowButtons.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                toggleFollow(this);
            });
            btn.closest('.instructor-card').classList.add('bound');
        });
        
        newViewCoursesButtons.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const instructorName = this.closest('.instructor-card').querySelector('h3').textContent;
                viewInstructorCourses(instructorName);
            });
            btn.closest('.instructor-card').classList.add('bound');
        });
        
        newCards.forEach(card => {
            card.addEventListener('click', function() {
                const instructorName = this.querySelector('h3').textContent;
                showInstructorModal(instructorName);
            });
            card.classList.add('bound');
        });
    }

    // 通用模态框函数
    function showModal(id, title, content) {
        // 创建或更新模态框
        let modal = document.getElementById(id);
        if (!modal) {
            modal = document.createElement('div');
            modal.id = id;
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <span class="close-modal">&times;</span>
                    <h2>${title}</h2>
                    <div class="modal-body">
                        ${content}
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            
            // 绑定关闭事件
            modal.querySelector('.close-modal').addEventListener('click', () => {
                modal.remove();
            });
        }
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // 点击外部关闭
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.remove();
                document.body.style.overflow = 'auto';
            }
        });
    }

    // 事件监听器
    instructorSearch.addEventListener('input', filterInstructors);
    expertiseFilter.addEventListener('change', filterInstructors);
    
    // 关闭模态框
    closeModal.addEventListener('click', () => {
        instructorModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === instructorModal) {
            instructorModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // 关注按钮事件
    followButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleFollow(this);
        });
    });
    
    // 查看详情按钮事件
    viewProfileButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const instructorName = this.closest('.featured-instructor').querySelector('h3').textContent;
            showInstructorModal(instructorName);
        });
    });
    
    // 查看课程按钮事件
    viewCoursesButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const instructorName = this.closest('.instructor-card').querySelector('h3').textContent;
            viewInstructorCourses(instructorName);
        });
    });
    
    // 成为讲师按钮
    becomeInstructorBtn.addEventListener('click', becomeInstructor);
    
    // 加载更多按钮
    loadMoreBtn.addEventListener('click', loadMoreInstructors);
    
    // 讲师卡片点击事件
    instructorCards.forEach(card => {
        card.addEventListener('click', function() {
            const instructorName = this.querySelector('h3').textContent;
            showInstructorModal(instructorName);
        });
    });
    
    featuredInstructors.forEach(card => {
        card.addEventListener('click', function() {
            const instructorName = this.querySelector('h3').textContent;
            showInstructorModal(instructorName);
        });
    });
    
    // 初始化关注状态
    const following = JSON.parse(localStorage.getItem('following') || '[]');
    followButtons.forEach(btn => {
        const card = btn.closest('.instructor-card, .featured-instructor');
        const instructorName = card.querySelector('h3').textContent;
        
        if (following.includes(instructorName)) {
            btn.classList.add('following');
            btn.textContent = '已关注';
        }
    });
    
    // 键盘快捷键
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K 聚焦搜索
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            instructorSearch.focus();
        }
        
        // Escape 关闭模态框
        if (e.key === 'Escape' && instructorModal.style.display === 'block') {
            instructorModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    console.log('讲师页面JavaScript已加载完成！');
});