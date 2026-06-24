import authors from '@/routes/admin/authors';
import articles from '@/routes/admin/articles';
import nestedAdmin from '@/routes/admin/admin';

const adminRoutes = {
    authors,
    articles,
    admin: nestedAdmin,
};

export default adminRoutes;
