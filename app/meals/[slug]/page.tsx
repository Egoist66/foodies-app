export default async function MealPage({params}: PageProps<'/meals/[slug]'>) {

    const slug = await params
    return (
        <section>
            <h1>Meal</h1>
        </section>
    );
}