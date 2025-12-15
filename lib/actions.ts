'use server'

import { signIn } from '@/auth'
import { AuthError } from 'next-auth'
import { PrismaClient } from '@prisma/client'
import { revalidatePath } from 'next/cache'

const prisma = new PrismaClient()

// --- Auth Actions ---
export async function authenticate(
    prevState: string | undefined,
    formData: FormData,
) {
    try {
        await signIn('credentials', formData)
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case 'CredentialsSignin':
                    return 'Invalid credentials.'
                default:
                    return 'Something went wrong.'
            }
        }
        throw error
    }
}

// --- Data Fetching Actions ---

export async function getDashboardStats() {
    const [
        totalHarvested,
        totalSold,
        produceList
    ] = await Promise.all([
        prisma.harvest.aggregate({
            _sum: { quantity: true },
        }),
        prisma.sale.aggregate({
            _sum: { quantity: true },
        }),
        prisma.produce.findMany({
            include: {
                harvests: true,
                sales: true,
            }
        })
    ])

    // Calculate dynamic stock for each produce
    const inventory = produceList.map(produce => {
        const harvested = produce.harvests.reduce((sum, h) => sum + h.quantity, 0)
        const sold = produce.sales.reduce((sum, s) => sum + s.quantity, 0)
        const stock = harvested - sold
        return {
            ...produce,
            harvested,
            sold,
            stock
        }
    })

    // Calculate total stock value is tricky without unit price for unsold stock, 
    // but we can just show total stock quantity for now.
    const totalStock = inventory.reduce((sum, item) => sum + item.stock, 0)

    return {
        totalHarvested: totalHarvested._sum.quantity || 0,
        totalSold: totalSold._sum.quantity || 0,
        totalStock,
        inventory
    }
}

export async function getRecentActivity() {
    const [harvests, sales, treatments] = await Promise.all([
        prisma.harvest.findMany({
            take: 5,
            orderBy: { date: 'desc' },
            include: { produce: true }
        }),
        prisma.sale.findMany({
            take: 5,
            orderBy: { date: 'desc' },
            include: { produce: true }
        }),
        prisma.treatment.findMany({
            take: 5,
            orderBy: { date: 'desc' }
        })
    ])

    // Normalize and merge for a single timeline? Or just return separately.
    // Returning separately is fine for different cards.
    return { harvests, sales, treatments }
}

export async function getProduceList() {
    return await prisma.produce.findMany()
}

export async function getTreatmentHistory() {
    return await prisma.treatment.findMany({
        orderBy: { date: 'desc' }
    })
}

// --- Mutation Actions ---

export async function createProduce(formData: FormData) {
    const name = formData.get('name') as string
    const variety = formData.get('variety') as string
    const unit = formData.get('unit') as string

    if (!name) throw new Error('Name is required')

    await prisma.produce.create({
        data: { name, variety, unit }
    })
    revalidatePath('/produce')
}

export async function recordHarvest(formData: FormData) {
    const produceId = formData.get('produceId') as string
    const quantity = parseFloat(formData.get('quantity') as string)
    const date = new Date(formData.get('date') as string)
    const field = formData.get('field') as string

    if (!produceId || !quantity || !date) throw new Error('Missing fields')

    await prisma.harvest.create({
        data: { produceId, quantity, date, field }
    })
    revalidatePath('/')
    revalidatePath('/harvest')
}

export async function recordSale(formData: FormData) {
    const produceId = formData.get('produceId') as string
    const quantity = parseFloat(formData.get('quantity') as string)
    const price = parseFloat(formData.get('price') as string)
    const customerName = formData.get('customerName') as string
    const date = new Date(formData.get('date') as string)

    if (!produceId || !quantity || !date || !price) throw new Error('Missing fields')

    // Check stock
    const produce = await prisma.produce.findUnique({
        where: { id: produceId },
        include: { harvests: true, sales: true }
    })

    if (!produce) throw new Error('Produce not found')

    const totalHarvested = produce.harvests.reduce((sum, h) => sum + h.quantity, 0)
    const totalSold = produce.sales.reduce((sum, s) => sum + s.quantity, 0)
    const currentStock = totalHarvested - totalSold

    if (quantity > currentStock) {
        return { error: `Insufficient stock. Available: ${currentStock} ${produce.unit}` }
    }

    await prisma.sale.create({
        data: {
            produceId,
            quantity,
            price,
            total: quantity * price,
            customerName,
            date
        }
    })
    revalidatePath('/')
    revalidatePath('/sales')
}

export async function recordTreatment(formData: FormData) {
    const cropType = formData.get('cropType') as string
    const type = formData.get('type') as string
    const productName = formData.get('productName') as string
    const purpose = formData.get('purpose') as string
    const date = new Date(formData.get('date') as string)
    const field = formData.get('field') as string

    await prisma.treatment.create({
        data: { cropType, type, productName, purpose, date, field }
    })
    revalidatePath('/treatments')
    revalidatePath('/')
}
