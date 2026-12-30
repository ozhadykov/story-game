import asyncio

async def foo():
    return 'dannie'

async def main():
    data = asyncio.create_task(foo())
    print(data)
    await data
    print(data)

asyncio.run(main())