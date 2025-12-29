import { useState, useEffect } from 'react'

interface Range {
  id: string
  start: number
  end: number
  study: boolean
  practice: boolean
}

interface Progress {
  ranges: Range[]
  currentRound: number
}

const generateRanges = (max: number): Range[] => {
  const ranges: Range[] = []
  for (let i = 1; i <= max; i += 10) {
    const end = Math.min(i + 9, max)
    ranges.push({
      id: `${i}-${end}`,
      start: i,
      end: end,
      study: false,
      practice: false
    })
  }
  return ranges
}

function App() {
  const [progress, setProgress] = useState<Progress>(() => {
    const saved = localStorage.getItem('engineerProgress')
    if (saved) {
      return JSON.parse(saved)
    }
    return {
      ranges: generateRanges(250),
      currentRound: 1,
    }
  })

  useEffect(() => {
    localStorage.setItem('engineerProgress', JSON.stringify(progress))
  }, [progress])

  const toggleStudy = (id: string) => {
    setProgress(prev => ({
      ...prev,
      ranges: prev.ranges.map(range =>
        range.id === id ? { ...range, study: !range.study } : range
      )
    }))
  }

  const togglePractice = (id: string) => {
    setProgress(prev => ({
      ...prev,
      ranges: prev.ranges.map(range =>
        range.id === id ? { ...range, practice: !range.practice } : range
      )
    }))
  }

  const isAllCompleted = progress.ranges.every(range => range.study && range.practice)

  const completeRound = () => {
    setProgress({
      ranges: progress.ranges.map(range => ({ ...range, study: false, practice: false })),
      currentRound: progress.currentRound + 1,
    })
  }

  const resetProgress = () => {
    if (confirm('모든 진도를 초기화하시겠습니까?')) {
      setProgress({
        ranges: progress.ranges.map(range => ({ ...range, study: false, practice: false })),
        currentRound: 1,
      })
    }
  }

  const addMoreRanges = () => {
    const lastRange = progress.ranges[progress.ranges.length - 1]
    const newStart = lastRange.end + 1
    const newEnd = newStart + 9
    const newRange: Range = {
      id: `${newStart}-${newEnd}`,
      start: newStart,
      end: newEnd,
      study: false,
      practice: false
    }
    setProgress(prev => ({
      ...prev,
      ranges: [...prev.ranges, newRange]
    }))
  }

  const totalRanges = progress.ranges.length
  const completedRanges = progress.ranges.filter(r => r.study && r.practice).length
  const totalProgress = Math.round((completedRanges / totalRanges) * 100)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              기술사 시험 진도 체크
            </h1>
            <p className="text-gray-600">체계적인 학습과 문제풀이로 합격을 향해!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <div className="text-sm font-semibold mb-2">현재 회독</div>
              <div className="text-4xl font-bold">{progress.currentRound}회독</div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
              <div className="text-sm font-semibold mb-2">전체 진행률</div>
              <div className="text-4xl font-bold">{totalProgress}%</div>
              <div className="text-sm mt-2 opacity-90">{completedRanges}/{totalRanges} 범위 완료</div>
            </div>
          </div>

          {isAllCompleted && (
            <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-6">
              <h2 className="text-xl font-bold text-green-800 mb-3">
                🎉 {progress.currentRound}회독 완료!
              </h2>
              <p className="text-green-700 mb-4">
                모든 범위의 학습과 문제풀이를 완료했습니다. 다음 회독을 시작하시겠습니까?
              </p>
              <button
                onClick={completeRound}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
              >
                다음 회독 시작하기
              </button>
            </div>
          )}

          <div className="mb-6 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b-2 border-gray-200">
                  <th className="py-4 px-4 text-left font-semibold text-gray-700">범위</th>
                  <th className="py-4 px-4 text-center font-semibold text-gray-700">학습하기</th>
                  <th className="py-4 px-4 text-center font-semibold text-gray-700">문제풀기</th>
                  <th className="py-4 px-4 text-center font-semibold text-gray-700">진행률</th>
                </tr>
              </thead>
              <tbody>
                {progress.ranges.map(range => {
                  const rangeProgress = ((range.study ? 1 : 0) + (range.practice ? 1 : 0)) / 2 * 100
                  return (
                    <tr key={range.id} className="border-b border-gray-100 hover:bg-gray-50 transition duration-150">
                      <td className="py-4 px-4 font-medium text-gray-800">
                        {range.start} ~ {range.end}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => toggleStudy(range.id)}
                          className={`w-8 h-8 rounded-lg border-2 transition duration-200 ${
                            range.study
                              ? 'bg-green-500 border-green-600 text-white'
                              : 'bg-white border-gray-300 hover:border-green-400'
                          }`}
                        >
                          {range.study && '✓'}
                        </button>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={() => togglePractice(range.id)}
                          className={`w-8 h-8 rounded-lg border-2 transition duration-200 ${
                            range.practice
                              ? 'bg-purple-500 border-purple-600 text-white'
                              : 'bg-white border-gray-300 hover:border-purple-400'
                          }`}
                        >
                          {range.practice && '✓'}
                        </button>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                            <div
                              className={`h-full transition-all duration-300 ${
                                rangeProgress === 100
                                  ? 'bg-green-500'
                                  : rangeProgress === 50
                                  ? 'bg-yellow-500'
                                  : 'bg-gray-300'
                              }`}
                              style={{ width: `${rangeProgress}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-600 w-12 text-right">
                            {rangeProgress}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className="flex gap-4">
            <button
              onClick={addMoreRanges}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
            >
              범위 추가 (+10)
            </button>
            <button
              onClick={resetProgress}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
            >
              전체 초기화
            </button>
          </div>
        </div>

        <div className="mt-6 text-center text-gray-600 text-sm">
          진도는 자동으로 저장됩니다
        </div>
      </div>
    </div>
  )
}

export default App
