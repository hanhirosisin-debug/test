import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D

# 参数：两个黑洞的位置和质量
d = 2.0  # 黑洞间距
M1 = M2 = 1.0  # 质量
G = 1.0  # 引力常数

# 黑洞位置
bh1_pos = np.array([-d/2, 0, 0])
bh2_pos = np.array([d/2, 0, 0])

# 创建网格（在 XY 平面上，Z=0）
x = np.linspace(-5, 5, 100)
y = np.linspace(-5, 5, 100)
X, Y = np.meshgrid(x, y)
Z_potential = np.zeros_like(X)

# 计算引力势
for i in range(len(x)):
    for j in range(len(y)):
        pos = np.array([x[i], y[j], 0])
        r1 = np.linalg.norm(pos - bh1_pos)
        r2 = np.linalg.norm(pos - bh2_pos)
        if r1 > 0.1:  # 避免奇点
            Z_potential[j, i] -= G * M1 / r1
        if r2 > 0.1:
            Z_potential[j, i] -= G * M2 / r2

# 创建 3D 图
fig = plt.figure(figsize=(10, 8))
ax = fig.add_subplot(111, projection='3d')

# 绘制势表面
surf = ax.plot_surface(X, Y, Z_potential, cmap='plasma', edgecolor='none', alpha=0.8)

# 添加颜色条
fig.colorbar(surf, ax=ax, shrink=0.5, aspect=5, label='Gravitational Potential')

# 设置标签
ax.set_xlabel('X')
ax.set_ylabel('Y')
ax.set_zlabel('Potential Φ')
ax.set_title('两个靠近黑洞的引力势 3D 可视化')

# 保存图像
plt.savefig('black_holes_gravitational_potential.png', dpi=300, bbox_inches='tight')
print("两个黑洞引力势 3D 图已保存为 black_holes_gravitational_potential.png")