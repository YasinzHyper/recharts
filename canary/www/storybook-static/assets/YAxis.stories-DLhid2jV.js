import{R as t}from"./iframe-DRbvObjB.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-BCS8br5I.js";import{R as h}from"./zIndexSlice-bDOJXPhk.js";import{L as A}from"./LineChart-D3g3ruE5.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-H0WgpQFq.js";import{X as f}from"./XAxis-Bq-j4WF8.js";import{L as E}from"./Legend-BubxQp0p.js";import{L as i}from"./Line-BYkH4kGm.js";import{T as v}from"./Tooltip-Chhq22qw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Chna9_Ox.js";import"./get-DkFe6FfX.js";import"./Label-DQF_cG0r.js";import"./Text-C5dgdG6d.js";import"./ZIndexLayer-BqqV4vDi.js";import"./index-Bdd3edru.js";import"./index-Dcwx0_sO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BBDj6Gpt.js";import"./redux-toolkit.esm-C27g7jfy.js";import"./axisSelectors-VEbOygWu.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CUMi7C7H.js";import"./tags-1ets24TJ.js";import"./Layer-C3_kgvWW.js";import"./types-BO7fdMdQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BJqvgGwh.js";import"./index-BUSY07Ws.js";import"./index-BKCDDqAu.js";import"./RechartsWrapper-D_WTvBvc.js";import"./index-uvXw_Xuf.js";import"./fillDefinitions-Qz96PyY4.js";import"./CartesianChart-DFj3LCcH.js";import"./chartDataContext-BF-nZlVC.js";import"./CategoricalChart-Dfg-wQEe.js";import"./Symbols-C3JLVYcN.js";import"./symbol-DeKa6oE6.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-CL3sN8y6.js";import"./Curve-BVoNJ7Nr.js";import"./step-Qxa060Cg.js";import"./useAnimationId-DF-puSff.js";import"./dataEntryStyles-B3sL185S.js";import"./ActivePoints-DF_95eHk.js";import"./Dot-BjYerd2u.js";import"./activeStyles-8fVRN6Tj.js";import"./ErrorBarContext-w2HCYuyZ.js";import"./SetGraphicalItem-PaTb8B2Y.js";import"./ActiveShapeUtils-C7sUCC_L.js";import"./useEffectiveDataKey-BCpG2ZkJ.js";import"./Cross-D8ILVvYk.js";import"./Rectangle-CSPZSn8v.js";import"./util-Dxo8gN5i.js";import"./Sector--hHcAvjA.js";const St={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Wt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args: Args) => {
    const width = getWidth(args.width);
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart width={600} height={300} data={coordinateWithValueData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis />
          <YAxis {...args} width={width} />
          <Legend />
          <Line dataKey="y" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    dataKey: 'pv',
    domain: [0, 300],
    type: 'number',
    allowDataOverflow: true,
    tickMargin: 20,
    angle: 45,
    width: '120',
    label: {
      value: 'The Axis Label',
      position: 'center',
      angle: 90
    }
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,u;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args: Args) => {
    const sampleData = [{
      category: 'Product A',
      value: 400,
      target: 450
    }, {
      category: 'Product B',
      value: 300,
      target: 350
    }, {
      category: 'Product C',
      value: 200,
      target: 250
    }, {
      category: 'Product D',
      value: 278,
      target: 300
    }, {
      category: 'Product E',
      value: 189,
      target: 220
    }];
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart data={sampleData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis {...args} tick={<CustomYAxisTickWithPadding />} width={100} />
          <Line type="monotone" dataKey="value" stroke="#3498db" name="Actual" />
          <Line type="monotone" dataKey="target" stroke="#e74c3c" strokeDasharray="5 5" name="Target" />
          <Tooltip />
          <Legend />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    padding: {
      top: 25,
      bottom: 35
    },
    width: 100,
    tickMargin: 10
  }
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Wt as __namedExportsOrder,St as default};
