import{R as t}from"./iframe-DRbvObjB.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BCS8br5I.js";import{R as l}from"./zIndexSlice-bDOJXPhk.js";import{C as x}from"./ComposedChart-BK5JbViA.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BFW8uEek.js";import{L as a}from"./Line-BYkH4kGm.js";import{X as c}from"./XAxis-Bq-j4WF8.js";import{T as g}from"./Tooltip-Chhq22qw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Chna9_Ox.js";import"./get-DkFe6FfX.js";import"./Label-DQF_cG0r.js";import"./Text-C5dgdG6d.js";import"./ZIndexLayer-BqqV4vDi.js";import"./index-Bdd3edru.js";import"./index-Dcwx0_sO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BBDj6Gpt.js";import"./redux-toolkit.esm-C27g7jfy.js";import"./axisSelectors-VEbOygWu.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CUMi7C7H.js";import"./tags-1ets24TJ.js";import"./Layer-C3_kgvWW.js";import"./types-BO7fdMdQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BJqvgGwh.js";import"./index-BUSY07Ws.js";import"./index-BKCDDqAu.js";import"./RechartsWrapper-D_WTvBvc.js";import"./index-uvXw_Xuf.js";import"./fillDefinitions-Qz96PyY4.js";import"./CartesianChart-DFj3LCcH.js";import"./chartDataContext-BF-nZlVC.js";import"./CategoricalChart-Dfg-wQEe.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B3sL185S.js";import"./Rectangle-CSPZSn8v.js";import"./useAnimationId-DF-puSff.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C7sUCC_L.js";import"./tooltipContext-CmgsbiKA.js";import"./ErrorBarContext-w2HCYuyZ.js";import"./activeStyles-8fVRN6Tj.js";import"./SetGraphicalItem-PaTb8B2Y.js";import"./getZIndexFromUnknown-SPmkbNyw.js";import"./useEffectiveDataKey-BCpG2ZkJ.js";import"./getRadiusAndStrokeWidthFromDot-CL3sN8y6.js";import"./Curve-BVoNJ7Nr.js";import"./step-Qxa060Cg.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DF_95eHk.js";import"./Dot-BjYerd2u.js";import"./Symbols-C3JLVYcN.js";import"./symbol-DeKa6oE6.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D8ILVvYk.js";import"./Sector--hHcAvjA.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
